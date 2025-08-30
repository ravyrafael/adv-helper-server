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
var PdfConversionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfConversionService = void 0;
const common_1 = require("@nestjs/common");
const path = require("path");
const file_service_1 = require("../../common/services/file.service");
let PdfConversionService = PdfConversionService_1 = class PdfConversionService {
    constructor(fileService) {
        this.fileService = fileService;
        this.logger = new common_1.Logger(PdfConversionService_1.name);
    }
    async convertPdfToImages(file, outputDir) {
        try {
            this.logger.log(`Starting PDF conversion for: ${file.originalname}`);
            const { convertPdfWithWorker } = require('./pdf-worker.js');
            let counter = 1;
            const images = [];
            const imageBuffers = await convertPdfWithWorker(file.path, {
                scale: 3,
            });
            for (const image of imageBuffers) {
                const filename = `page.${counter}.png`;
                const imagePath = path.join(outputDir, filename);
                await this.fileService.writeFile(imagePath, image);
                images.push({
                    page: counter,
                    filename: filename,
                    path: imagePath,
                    size: image.length,
                });
                this.logger.debug(`Converted page ${counter} - ${filename}`);
                counter++;
            }
            this.logger.log(`Successfully converted ${images.length} pages`);
            return images;
        }
        catch (error) {
            this.logger.error(`PDF conversion failed: ${error.message}`, error.stack);
            throw new common_1.InternalServerErrorException(`Erro na conversão do PDF: ${error.message}`);
        }
    }
    async processUploadedPdf(file) {
        if (!file) {
            throw new common_1.BadRequestException('Nenhum arquivo PDF foi enviado');
        }
        if (file.mimetype !== 'application/pdf') {
            throw new common_1.BadRequestException('Apenas arquivos PDF são permitidos');
        }
        const outputDir = this.fileService.generateOutputDirectoryPath(file.filename);
        try {
            await this.fileService.ensureDirectoryExists(outputDir);
            const images = await this.convertPdfToImages(file, outputDir);
            await this.fileService.deleteFile(file.path);
            return {
                success: true,
                message: 'PDF convertido em imagens com sucesso',
                originalFile: file.originalname,
                totalPages: images.length,
                outputDirectory: outputDir,
                images,
                timestamp: new Date().toISOString(),
            };
        }
        catch (error) {
            await this.fileService.deleteFile(file.path);
            throw error;
        }
    }
    async listConversions() {
        try {
            const outputPath = path.join(process.cwd(), 'output');
            const directories = await this.fileService.listDirectories(outputPath);
            const conversions = [];
            for (const dir of directories) {
                const dirPath = path.join(outputPath, dir);
                const stats = await this.fileService.getDirectoryStats(dirPath);
                conversions.push({
                    id: dir,
                    createdAt: stats.createdAt,
                    totalPages: stats.imageFiles,
                    imageFiles: stats.imageFiles,
                    totalSize: stats.totalSize,
                    path: dirPath,
                });
            }
            return conversions.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        }
        catch (error) {
            this.logger.error(`Failed to list conversions: ${error.message}`, error.stack);
            throw new common_1.InternalServerErrorException('Erro ao listar conversões');
        }
    }
};
exports.PdfConversionService = PdfConversionService;
exports.PdfConversionService = PdfConversionService = PdfConversionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [file_service_1.FileService])
], PdfConversionService);
//# sourceMappingURL=pdf-conversion.service.js.map