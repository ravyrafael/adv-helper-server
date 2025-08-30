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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConversionsListResponseDto = exports.ConversionSummaryDto = exports.ConversionResponseDto = exports.ConvertedImageDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ConvertedImageDto {
}
exports.ConvertedImageDto = ConvertedImageDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Page number', example: 1 }),
    __metadata("design:type", Number)
], ConvertedImageDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Generated filename', example: 'page.1.png' }),
    __metadata("design:type", String)
], ConvertedImageDto.prototype, "filename", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Full path to the image',
        example: 'output/uuid_document/page.1.png',
    }),
    __metadata("design:type", String)
], ConvertedImageDto.prototype, "path", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'File size in bytes', example: 320663 }),
    __metadata("design:type", Number)
], ConvertedImageDto.prototype, "size", void 0);
class ConversionResponseDto {
}
exports.ConversionResponseDto = ConversionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Operation success status', example: true }),
    __metadata("design:type", Boolean)
], ConversionResponseDto.prototype, "success", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Success message',
        example: 'PDF convertido em imagens com sucesso',
    }),
    __metadata("design:type", String)
], ConversionResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Original filename',
        example: 'documento.pdf',
    }),
    __metadata("design:type", String)
], ConversionResponseDto.prototype, "originalFile", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total number of pages', example: 17 }),
    __metadata("design:type", Number)
], ConversionResponseDto.prototype, "totalPages", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Output directory path',
        example: 'output/uuid_documento',
    }),
    __metadata("design:type", String)
], ConversionResponseDto.prototype, "outputDirectory", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [ConvertedImageDto],
        description: 'Array of converted images',
    }),
    __metadata("design:type", Array)
], ConversionResponseDto.prototype, "images", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Conversion timestamp',
        example: '2025-08-29T14:56:25.352Z',
    }),
    __metadata("design:type", String)
], ConversionResponseDto.prototype, "timestamp", void 0);
class ConversionSummaryDto {
}
exports.ConversionSummaryDto = ConversionSummaryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique conversion ID',
        example: 'uuid_documento',
    }),
    __metadata("design:type", String)
], ConversionSummaryDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Creation timestamp',
        example: '2025-08-29T14:56:25.352Z',
    }),
    __metadata("design:type", Date)
], ConversionSummaryDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total number of pages', example: 17 }),
    __metadata("design:type", Number)
], ConversionSummaryDto.prototype, "totalPages", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of image files', example: 17 }),
    __metadata("design:type", Number)
], ConversionSummaryDto.prototype, "imageFiles", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total size in bytes', example: 6234567 }),
    __metadata("design:type", Number)
], ConversionSummaryDto.prototype, "totalSize", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Full path to conversion directory',
        example: '/path/to/output/uuid_documento',
    }),
    __metadata("design:type", String)
], ConversionSummaryDto.prototype, "path", void 0);
class ConversionsListResponseDto {
}
exports.ConversionsListResponseDto = ConversionsListResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [ConversionSummaryDto],
        description: 'List of all conversions',
    }),
    __metadata("design:type", Array)
], ConversionsListResponseDto.prototype, "conversions", void 0);
//# sourceMappingURL=conversion-response.dto.js.map