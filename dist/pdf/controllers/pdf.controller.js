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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var PdfController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const multer_1 = require("multer");
const uuid_1 = require("uuid");
const path = require("path");
const fs = require("fs");
const pdf_conversion_service_1 = require("../services/pdf-conversion.service");
const openai_service_1 = require("../services/openai.service");
const upload_pdf_dto_1 = require("../dto/upload-pdf.dto");
const conversion_response_dto_1 = require("../dto/conversion-response.dto");
const analysis_response_dto_1 = require("../dto/analysis-response.dto");
const multerConfig = {
    storage: (0, multer_1.diskStorage)({
        destination: './uploads',
        filename: (req, file, callback) => {
            const uniqueName = `${(0, uuid_1.v4)()}_${file.originalname}`;
            callback(null, uniqueName);
        },
    }),
    fileFilter: (req, file, callback) => {
        if (file.mimetype === 'application/pdf') {
            callback(null, true);
        }
        else {
            callback(new Error('Apenas arquivos PDF são permitidos'), false);
        }
    },
    limits: {
        fileSize: 50 * 1024 * 1024,
    },
};
let PdfController = PdfController_1 = class PdfController {
    constructor(pdfConversionService, openaiService) {
        this.pdfConversionService = pdfConversionService;
        this.openaiService = openaiService;
        this.logger = new common_1.Logger(PdfController_1.name);
    }
    async convertPdf(file) {
        this.logger.log(`Converting PDF: ${file?.originalname}`);
        const result = await this.pdfConversionService.processUploadedPdf(file);
        this.logger.log(`Conversion completed: ${result.totalPages} pages generated`);
        return result;
    }
    async listConversions() {
        this.logger.log('Listing all conversions');
        const conversions = await this.pdfConversionService.listConversions();
        this.logger.log(`Found ${conversions.length} conversions`);
        return { conversions };
    }
    async listDocuments() {
        try {
            const conversions = await this.pdfConversionService.listConversions();
            const documents = [];
            for (const conversion of conversions) {
                const document = {
                    id: conversion.id,
                    filename: `${conversion.id}.pdf`,
                    originalName: conversion.id.split('_').slice(1).join('_') + '.pdf',
                    createdAt: conversion.createdAt,
                    totalImages: conversion.totalPages,
                    status: 'converted',
                    hasAnalysis: false,
                    analysisData: null,
                };
                try {
                    const cacheFilePath = path.join(process.cwd(), 'output', conversion.id, 'analysis_cache.json');
                    if (fs.existsSync(cacheFilePath)) {
                        const cacheContent = fs.readFileSync(cacheFilePath, 'utf8');
                        const cacheData = JSON.parse(cacheContent);
                        if (cacheData.completed && cacheData.result) {
                            document.hasAnalysis = true;
                            document.status = 'analyzed';
                            document.analysisData = {
                                totalContratos: cacheData.result?.contratos?.length || 0,
                                totalDescontosCartao: cacheData.result?.descontos_cartao?.length || 0,
                                beneficiario: cacheData.result?.beneficiario?.nome || 'N/A',
                                dataEmissao: cacheData.result?.data_emissao || 'N/A',
                            };
                        }
                    }
                }
                catch (error) {
                    this.logger.debug(`No analysis cache available for ${conversion.id}`);
                }
                documents.push(document);
            }
            return {
                success: true,
                data: documents,
                total: documents.length,
            };
        }
        catch (error) {
            this.logger.error(`Error listing documents: ${error.message}`);
            throw new common_1.BadRequestException(`Erro ao listar documentos: ${error.message}`);
        }
    }
    async analyzeContract(conversionId) {
        this.logger.log(`Analyzing contract for conversion: ${conversionId}`);
        if (!conversionId || conversionId.trim() === '') {
            throw new common_1.BadRequestException('ID de conversão é obrigatório');
        }
        try {
            const conversions = await this.pdfConversionService.listConversions();
            const conversion = conversions.find((c) => c.id === conversionId);
            if (!conversion) {
                throw new common_1.NotFoundException(`Conversão com ID ${conversionId} não encontrada`);
            }
            const outputDir = path.join(process.cwd(), 'output', conversionId);
            const imagePaths = [];
            for (let i = 1; i <= conversion.totalPages; i++) {
                const imagePath = path.join(outputDir, `page.${i}.png`);
                imagePaths.push(imagePath);
            }
            this.logger.log(`Found ${imagePaths.length} images for analysis`);
            const analysis = await this.openaiService.analyzeContractImages(imagePaths);
            this.logger.log('Contract analysis completed successfully');
            return {
                success: true,
                message: 'Análise de contrato concluída com sucesso',
                conversionId,
                analysis,
                totalImages: imagePaths.length,
                timestamp: new Date().toISOString(),
            };
        }
        catch (error) {
            this.logger.error(`Error analyzing contract: ${error.message}`, error.stack);
            if (error instanceof common_1.BadRequestException ||
                error instanceof common_1.NotFoundException) {
                throw error;
            }
            throw new common_1.BadRequestException(`Erro na análise do contrato: ${error.message}`);
        }
    }
};
exports.PdfController = PdfController;
__decorate([
    (0, common_1.Post)('convert'),
    (0, swagger_1.ApiOperation)({
        summary: 'Converter PDF em imagens',
        description: 'Converte um arquivo PDF em imagens PNG de alta qualidade (escala 3x)',
    }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        description: 'PDF file to convert',
        type: upload_pdf_dto_1.UploadPdfDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        description: 'PDF convertido com sucesso',
        type: conversion_response_dto_1.ConversionResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.BAD_REQUEST,
        description: 'Arquivo inválido ou dados incorretos',
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'Erro interno durante a conversão',
    }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', multerConfig)),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PdfController.prototype, "convertPdf", null);
__decorate([
    (0, common_1.Get)('conversions'),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar conversões',
        description: 'Lista todas as conversões de PDF realizadas, ordenadas por data de criação',
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        description: 'Lista de conversões recuperada com sucesso',
        type: conversion_response_dto_1.ConversionsListResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'Erro interno ao listar conversões',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PdfController.prototype, "listConversions", null);
__decorate([
    (0, common_1.Get)('documents'),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar documentos convertidos',
        description: 'Lista todos os documentos convertidos com informações de análise',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Lista de documentos recuperada com sucesso',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PdfController.prototype, "listDocuments", null);
__decorate([
    (0, common_1.Post)('analyze/:conversionId'),
    (0, swagger_1.ApiOperation)({
        summary: 'Analisar contrato com ChatGPT',
        description: 'Envia as imagens de uma conversão para o ChatGPT analisar e extrair dados do contrato',
    }),
    (0, swagger_1.ApiParam)({
        name: 'conversionId',
        description: 'ID da conversão gerada anteriormente',
        example: 'ac3df69e-f171-462d-8b71-fc099ef72d2e_extrato_emprestimo_consignado_completo_260324',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Análise do contrato realizada com sucesso',
        type: analysis_response_dto_1.ContractAnalysisResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'ID de conversão inválido',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Conversão não encontrada',
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Erro interno na análise',
    }),
    __param(0, (0, common_1.Param)('conversionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PdfController.prototype, "analyzeContract", null);
exports.PdfController = PdfController = PdfController_1 = __decorate([
    (0, swagger_1.ApiTags)('pdf'),
    (0, common_1.Controller)('pdf'),
    __metadata("design:paramtypes", [pdf_conversion_service_1.PdfConversionService,
        openai_service_1.OpenAIService])
], PdfController);
//# sourceMappingURL=pdf.controller.js.map