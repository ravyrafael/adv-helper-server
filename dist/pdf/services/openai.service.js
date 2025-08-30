"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var OpenAIService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenAIService = void 0;
const common_1 = require("@nestjs/common");
const openai_1 = require("openai");
const fs = require("fs");
const path = require("path");
let OpenAIService = OpenAIService_1 = class OpenAIService {
    constructor() {
        this.logger = new common_1.Logger(OpenAIService_1.name);
        if (!process.env.OPENAI_API_KEY) {
            this.logger.warn('OPENAI_API_KEY não configurada - funcionalidade de análise desabilitada');
        }
        else {
            this.openai = new openai_1.default({
                apiKey: process.env.OPENAI_API_KEY,
            });
        }
    }
    async analyzeContractImages(imagePaths) {
        if (!this.openai) {
            throw new Error('OpenAI API não configurada');
        }
        const outputDir = path.dirname(imagePaths[0]);
        const cacheFilePath = path.join(outputDir, 'analysis_cache.json');
        this.logger.log(`Iniciando análise de ${imagePaths.length} imagens (uma por vez)`);
        let cacheData = null;
        if (fs.existsSync(cacheFilePath)) {
            try {
                const cacheContent = fs.readFileSync(cacheFilePath, 'utf8');
                cacheData = JSON.parse(cacheContent);
                if (cacheData.completed && cacheData.totalPages === imagePaths.length) {
                    this.logger.log('Análise já concluída, retornando cache');
                    return cacheData.result;
                }
                this.logger.log(`Cache encontrado: ${cacheData.processedPages?.length || 0} páginas já processadas`);
            }
            catch (error) {
                this.logger.warn('Erro ao ler cache, reiniciando análise:', error);
                cacheData = null;
            }
        }
        try {
            const allExtractedData = cacheData?.extractedData || [];
            const processedPages = cacheData?.processedPages || [];
            for (let i = 0; i < imagePaths.length; i++) {
                const pageNumber = i + 1;
                if (processedPages.includes(pageNumber)) {
                    this.logger.debug(`Página ${pageNumber} já processada, pulando`);
                    continue;
                }
                const imagePath = imagePaths[i];
                this.logger.log(`Processando imagem ${pageNumber}/${imagePaths.length}: ${path.basename(imagePath)}`);
                const fullPath = path.resolve(imagePath);
                const imageBuffer = fs.readFileSync(fullPath);
                const base64Image = imageBuffer.toString('base64');
                const imageContent = {
                    type: 'image_url',
                    image_url: {
                        url: `data:image/png;base64,${base64Image}`,
                        detail: 'high',
                    },
                };
                const prompt = `Extraia TODOS os dados visíveis desta imagem e retorne APENAS um JSON válido.
Se não houver dados relevantes, retorne {"dados": "nenhum"}.

Formato esperado:
- Dados de beneficiário
- Informações de margem
- Contratos (ativos, suspensos, excluídos)
- Dados de cartão de crédito
- Qualquer outra informação visível

Retorne APENAS JSON sem texto adicional:`;
                const response = await this.openai.chat.completions.create({
                    model: 'gpt-4o',
                    messages: [
                        {
                            role: 'system',
                            content: 'Você é um extrator de dados especializado. Retorne APENAS JSON válido, sem texto adicional.',
                        },
                        {
                            role: 'user',
                            content: [
                                {
                                    type: 'text',
                                    text: prompt,
                                },
                                imageContent,
                            ],
                        },
                    ],
                    max_tokens: 4000,
                    temperature: 0,
                    response_format: { type: 'json_object' },
                });
                const content = response.choices[0]?.message?.content;
                if (!content) {
                    this.logger.warn(`Resposta vazia para imagem ${pageNumber}`);
                    processedPages.push(pageNumber);
                    this.saveCache(cacheFilePath, allExtractedData, processedPages, imagePaths.length, false);
                    continue;
                }
                this.logger.debug(`Processando resposta da imagem ${pageNumber}`);
                try {
                    let jsonStr = content.trim();
                    if (jsonStr.startsWith('```json')) {
                        jsonStr = jsonStr.slice(7);
                    }
                    if (jsonStr.startsWith('```')) {
                        jsonStr = jsonStr.slice(3);
                    }
                    if (jsonStr.endsWith('```')) {
                        jsonStr = jsonStr.slice(0, -3);
                    }
                    const firstBrace = jsonStr.indexOf('{');
                    const lastBrace = jsonStr.lastIndexOf('}');
                    if (firstBrace >= 0 && lastBrace > firstBrace) {
                        jsonStr = jsonStr.substring(firstBrace, lastBrace + 1);
                    }
                    const parsedData = JSON.parse(jsonStr);
                    if (parsedData &&
                        typeof parsedData === 'object' &&
                        parsedData.dados !== 'nenhum') {
                        allExtractedData.push({
                            page: pageNumber,
                            data: parsedData,
                        });
                        this.logger.log(`Dados extraídos da imagem ${pageNumber}`);
                    }
                    else {
                        this.logger.debug(`Nenhum dado relevante na imagem ${pageNumber}`);
                    }
                    processedPages.push(pageNumber);
                    this.saveCache(cacheFilePath, allExtractedData, processedPages, imagePaths.length, false);
                }
                catch (parseError) {
                    this.logger.warn(`Erro ao processar imagem ${pageNumber}:`, parseError);
                    processedPages.push(pageNumber);
                    this.saveCache(cacheFilePath, allExtractedData, processedPages, imagePaths.length, false);
                }
            }
            this.logger.log(`Processamento concluído. ${allExtractedData.length} imagens com dados`);
            const result = this.consolidateExtractedData(allExtractedData);
            this.saveCache(cacheFilePath, allExtractedData, processedPages, imagePaths.length, true, result);
            return result;
        }
        catch (error) {
            this.logger.error('Erro na análise com OpenAI:', error);
            throw error;
        }
    }
    saveCache(cacheFilePath, extractedData, processedPages, totalPages, completed, result) {
        try {
            const cacheData = {
                timestamp: new Date().toISOString(),
                completed,
                totalPages,
                processedPages: processedPages.sort((a, b) => a - b),
                extractedData,
                result: completed ? result : null,
                metadata: {
                    version: '1.0',
                    totalExtracted: extractedData.length,
                    progressPercent: Math.round((processedPages.length / totalPages) * 100),
                },
            };
            fs.writeFileSync(cacheFilePath, JSON.stringify(cacheData, null, 2));
            this.logger.debug(`Cache salvo: ${processedPages.length}/${totalPages} páginas processadas`);
        }
        catch (error) {
            this.logger.warn('Erro ao salvar cache:', error);
        }
    }
    consolidateExtractedData(extractedData) {
        this.logger.log('Agrupando dados extraídos sem mapeamento');
        const result = {
            metadata: {
                fonte: 'INSS',
                documento: 'Historico de Emprestimo Consignado',
                total_paginas: extractedData.length,
                data_processamento: new Date().toISOString(),
            },
        };
        for (const extracted of extractedData) {
            const pageData = extracted.data;
            for (const [key, value] of Object.entries(pageData)) {
                if (value !== null && value !== undefined) {
                    if (Array.isArray(value)) {
                        if (!result[key]) {
                            result[key] = [];
                        }
                        result[key].push(...value);
                    }
                    else {
                        result[key] = value;
                    }
                }
            }
        }
        this.logger.log('Consolidação por tipo concluída');
        return result;
    }
};
exports.OpenAIService = OpenAIService;
exports.OpenAIService = OpenAIService = OpenAIService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], OpenAIService);
//# sourceMappingURL=openai.service.js.map