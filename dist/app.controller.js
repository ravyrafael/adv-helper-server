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
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
let AppController = class AppController {
    getAppInfo() {
        return {
            message: 'Sistema de Auxílio de Advocacia - API para conversão de PDF em imagens',
            version: '2.0.0',
            framework: 'NestJS',
            endpoints: {
                convert: 'POST /api/v1/pdf/convert',
                conversions: 'GET /api/v1/pdf/conversions',
                auth: 'GET /api/v1/auth/status',
                health: 'GET /api/v1/health',
                docs: 'GET /api/docs',
            },
            features: [
                'Conversão de PDF para imagens PNG',
                'Alta qualidade (escala 3x)',
                'Arquitetura modular com NestJS',
                'Documentação automática com Swagger',
                'Rate limiting e segurança',
                'Preparado para autenticação',
                'Validação de dados',
                'Logs estruturados',
            ],
        };
    }
    getHealth() {
        return {
            status: 'OK',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
        };
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Informações da API',
        description: 'Retorna informações gerais sobre a API',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Informações da API',
        schema: {
            type: 'object',
            properties: {
                message: { type: 'string' },
                version: { type: 'string' },
                endpoints: { type: 'object' },
                features: { type: 'array', items: { type: 'string' } },
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "getAppInfo", null);
__decorate([
    (0, common_1.Get)('health'),
    (0, swagger_1.ApiOperation)({
        summary: 'Health check',
        description: 'Verifica se a API está funcionando',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'API está funcionando',
        schema: {
            type: 'object',
            properties: {
                status: { type: 'string', example: 'OK' },
                timestamp: { type: 'string', example: '2025-08-29T14:56:25.352Z' },
                uptime: { type: 'number', example: 12345 },
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "getHealth", null);
exports.AppController = AppController = __decorate([
    (0, swagger_1.ApiTags)('health'),
    (0, common_1.Controller)()
], AppController);
//# sourceMappingURL=app.controller.js.map