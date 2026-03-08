"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const platform_fastify_1 = require("@nestjs/platform-fastify");
const multipart_1 = __importDefault(require("@fastify/multipart"));
const app_module_1 = require("./components/app.module");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const helmet_1 = __importDefault(require("@fastify/helmet"));
const cookie_1 = __importDefault(require("@fastify/cookie"));
const compress_1 = __importDefault(require("@fastify/compress"));
const fs_1 = __importDefault(require("fs"));
const configService = new config_1.ConfigService();
const certB64 = process.env.DATABASE_CA_B64;
const certPath = '/tmp/ca.pem';
const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
if (certB64) {
    fs_1.default.writeFileSync(certPath, Buffer.from(certB64, 'base64'));
    const existingUrl = process.env.DATABASE_URL;
    const separator = existingUrl?.includes('?') ? '&' : '?';
    process.env.DATABASE_URL = `${existingUrl}${separator}sslmode=verify-ca&sslrootcert=${certPath}`;
}
const bootstrap = async () => {
    const logger = new common_1.Logger('NestApplication');
    const port = Number(configService.get('MAIN_PORT')) || 8080;
    const isProduction = configService.get('NODE_ENV') === 'production';
    const logLevels = isProduction
        ? ['error', 'warn', 'log']
        : ['error', 'warn', 'log', 'verbose', 'debug'];
    const app = await core_1.NestFactory.create(app_module_1.AppModule, new platform_fastify_1.FastifyAdapter(), {
        logger: logLevels,
        cors: { origin: true, credentials: true, methods },
    });
    await app.register(compress_1.default, { encodings: ['gzip', 'deflate'] });
    await app.register(multipart_1.default, {
        attachFieldsToBody: 'keyValues',
        limits: {
            fileSize: 10 * 1024 * 1024,
            files: 10,
            fields: 100,
        },
    });
    await app.register(cookie_1.default);
    await app.register(helmet_1.default);
    app.setGlobalPrefix('/api/v1');
    await app.listen(port, '0.0.0.0', () => {
        logger.log(`Listening on http://127.0.0.1:${port} / ${process.env?.BASE_URL}`);
    });
};
bootstrap();
//# sourceMappingURL=main.js.map