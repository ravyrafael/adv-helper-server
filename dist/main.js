"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const helmet_1 = require("helmet");
const app_module_1 = require("./app.module");
const dotenv = require("dotenv");
dotenv.config();
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use((0, helmet_1.default)());
    app.enableCors({
        origin: process.env.ALLOWED_ORIGINS?.split(',') || [
            'http://localhost:3000',
            'http://localhost:3001',
        ],
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        disableErrorMessages: process.env.NODE_ENV === 'production',
    }));
    app.setGlobalPrefix('api/v1');
    if (process.env.NODE_ENV !== 'production') {
        const config = new swagger_1.DocumentBuilder()
            .setTitle('Adv Helper API')
            .setDescription('Sistema de Auxílio de Advocacia - API para conversão de PDF em imagens')
            .setVersion('1.0')
            .addBearerAuth()
            .addTag('pdf', 'Operações relacionadas a conversão de PDF')
            .addTag('auth', 'Autenticação e autorização')
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, config);
        swagger_1.SwaggerModule.setup('api/docs', app, document);
    }
    const port = process.env.PORT || 3001;
    await app.listen(port);
    console.log('🚀 Servidor NestJS rodando na porta', port);
    console.log('📁 Diretório de uploads:', process.cwd() + '/uploads');
    console.log('📁 Diretório de saída:', process.cwd() + '/output');
    console.log('🌐 Acesse: http://localhost:' + port);
    console.log('📚 Documentação: http://localhost:' + port + '/api/docs');
}
bootstrap();
//# sourceMappingURL=main.js.map