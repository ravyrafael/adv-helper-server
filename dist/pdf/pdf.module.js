"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfModule = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const pdf_controller_1 = require("./controllers/pdf.controller");
const pdf_conversion_service_1 = require("./services/pdf-conversion.service");
const openai_service_1 = require("./services/openai.service");
const common_module_1 = require("../common/common.module");
let PdfModule = class PdfModule {
};
exports.PdfModule = PdfModule;
exports.PdfModule = PdfModule = __decorate([
    (0, common_1.Module)({
        imports: [
            common_module_1.CommonModule,
            platform_express_1.MulterModule.register({
                dest: './uploads',
            }),
        ],
        controllers: [pdf_controller_1.PdfController],
        providers: [pdf_conversion_service_1.PdfConversionService, openai_service_1.OpenAIService],
        exports: [pdf_conversion_service_1.PdfConversionService, openai_service_1.OpenAIService],
    })
], PdfModule);
//# sourceMappingURL=pdf.module.js.map