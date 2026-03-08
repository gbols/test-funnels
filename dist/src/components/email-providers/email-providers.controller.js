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
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailProvidersController = void 0;
const common_1 = require("@nestjs/common");
const email_providers_service_1 = require("./email-providers.service");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const common_2 = require("@nestjs/common");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let EmailProvidersController = class EmailProvidersController {
    emailProvidersService;
    constructor(emailProvidersService) {
        this.emailProvidersService = emailProvidersService;
    }
    async findOne(reply, query) {
        const authUrl = await this.emailProvidersService.getOAuthClient(query);
        return reply.status(302).redirect(authUrl);
    }
    async resetConfiguration(merchantReference) {
        await this.emailProvidersService.resetConfigurationHandler(merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'configuration reset successfully',
        };
    }
    async processRedirect(query) {
        await this.emailProvidersService.storeToken(query);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'auth process successfully concluded',
        };
    }
    async processCreditTransaction(request, reply) {
        try {
            const authHeader = request.headers.authorization || '';
            const token = authHeader.replace('Bearer ', '');
            const { message } = request.body;
            const decodedData = JSON.parse(Buffer.from(message.data, 'base64').toString('utf8'));
            const ok = await this.emailProvidersService.processCreditTransaction(token, decodedData);
            if (ok)
                return reply.status(200).send('OK');
            return reply.status(400).send('Something went wrong when processing the transaction');
        }
        catch (error) {
            console.error('Invalid token', error);
            reply.status(401).send('Unauthorized');
        }
    }
};
exports.EmailProvidersController = EmailProvidersController;
__decorate([
    (0, common_1.Get)('auth/google'),
    __param(0, (0, common_1.Response)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], EmailProvidersController.prototype, "findOne", null);
__decorate([
    (0, common_2.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('reset'),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmailProvidersController.prototype, "resetConfiguration", null);
__decorate([
    (0, common_1.Get)('oauth2callback'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EmailProvidersController.prototype, "processRedirect", null);
__decorate([
    (0, common_1.Post)('gmail/push'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], EmailProvidersController.prototype, "processCreditTransaction", null);
exports.EmailProvidersController = EmailProvidersController = __decorate([
    (0, common_1.Controller)('email-providers'),
    __metadata("design:paramtypes", [email_providers_service_1.EmailProvidersService])
], EmailProvidersController);
//# sourceMappingURL=email-providers.controller.js.map