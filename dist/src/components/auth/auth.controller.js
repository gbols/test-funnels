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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const auth_service_1 = require("./auth.service");
const merchant_dto_1 = require("../merchants/merchant.dto");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const localAuth_guard_1 = require("./localAuth.guard");
const auth_dto_1 = require("./auth.dto");
const jwtAuth_guard_1 = require("./jwtAuth.guard");
const event_emitter_1 = require("@nestjs/event-emitter");
const merchant_created_event_1 = require("./events/merchant-created.event");
const jwtRefresh_guard_1 = require("./jwtRefresh.guard");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let AuthController = class AuthController {
    authService;
    eventEmitter;
    constructor(authService, eventEmitter) {
        this.authService = authService;
        this.eventEmitter = eventEmitter;
    }
    async create(createMerchantDto) {
        const { merchant, merchantUser } = await this.authService.register(createMerchantDto);
        const { email, phone } = merchantUser;
        this.eventEmitter.emit('merchant.created', new merchant_created_event_1.MerchantCreatedEvent({ email, phone }));
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'merchant successfully registered',
            data: merchant,
        };
    }
    async resendCode(resendCodeMerchantDto) {
        await this.authService.resendToken(resendCodeMerchantDto);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'merchant token successfully resent',
        };
    }
    async sendReferralCode(resendCodeMerchantDto, merchant, reply) {
        await this.authService.sendReferralCode(resendCodeMerchantDto, merchant);
        return reply.send({
            statusCode: common_1.HttpStatus.CREATED,
            message: 'referral code successfully sent',
        });
    }
    async verify(verifyMerchantDto) {
        const merchantUser = await this.authService.verifyRegistration(verifyMerchantDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant successfully verified',
            data: merchantUser,
        };
    }
    async forgotPassword(forgotPasswordDto, reply) {
        await this.authService.forgotPasswordFlow(forgotPasswordDto);
        return reply.send({
            statusCode: common_1.HttpStatus.OK,
            message: 'password successfully changed',
        });
    }
    async updatePassword(changePasswordDto, reply) {
        await this.authService.changePasswordFlow(changePasswordDto);
        return reply.send({
            statusCode: common_1.HttpStatus.OK,
            message: 'password successfully changed',
        });
    }
    async logIn(_loginInfo, request, reply) {
        const merchantUser = request.user;
        await this.authService.setCurrentRefreshToken(merchantUser);
        const accessToken = await this.authService.getCookieWithJwtAccessToken(merchantUser, false);
        const refreshToken = this.authService.getCookieWithJwtRefreshToken(merchantUser);
        return reply.send({
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant successfully logged in',
            data: {
                accessToken,
                refreshToken,
            },
        });
    }
    async logOut(request, reply) {
        const merchantUser = request.user;
        await this.authService.modifyRefreshTokenVersion(merchantUser);
        return reply.send({
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant successfully logged out',
        });
    }
    async refresh(request, reply) {
        const merchantUser = request.user;
        let refreshToken = request.headers.refresh;
        const newAccessToken = await this.authService.getCookieWithJwtAccessToken(merchantUser, true);
        refreshToken = this.authService.getCookieWithJwtRefreshToken(merchantUser, refreshToken);
        return reply.send({
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant info successfully retrieved',
            data: {
                accessToken: newAccessToken,
                refreshToken,
            },
        });
    }
    authenticate(request) {
        const merchantUser = request.user;
        delete merchantUser.password;
        delete merchantUser.refreshTokenVersion;
        delete merchantUser.accessTokenVersion;
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant info successfully retrieved',
            data: merchantUser,
        };
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)('register'),
    (0, common_1.UsePipes)(new validation_pipe_1.ValidationPipe(merchant_dto_1.createMerchantSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('resend-code'),
    (0, common_1.UsePipes)(new validation_pipe_1.ValidationPipe(merchant_dto_1.resendCodeMerchantSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [merchant_dto_1.ResendCodeMerchantDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "resendCode", null);
__decorate([
    (0, common_1.Post)('send-referral-code'),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(merchant_dto_1.resendCodeMerchantSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)()),
    __param(2, (0, common_1.Response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [merchant_dto_1.ResendCodeMerchantDto, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "sendReferralCode", null);
__decorate([
    (0, common_1.Put)('verify'),
    (0, common_1.UsePipes)(new validation_pipe_1.ValidationPipe(merchant_dto_1.verifyMerchantSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [merchant_dto_1.VerifyMerchantDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "verify", null);
__decorate([
    (0, common_1.Put)('forgot-password'),
    (0, common_1.UsePipes)(new validation_pipe_1.ValidationPipe(merchant_dto_1.forgotPasswordSchema)),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [merchant_dto_1.ForgotPasswordDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "forgotPassword", null);
__decorate([
    (0, common_1.Put)('change-password'),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.UsePipes)(new validation_pipe_1.ValidationPipe(merchant_dto_1.changePasswordSchema)),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [merchant_dto_1.ChangePasswordDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "updatePassword", null);
__decorate([
    (0, common_1.Post)('log-in'),
    (0, common_1.UseGuards)(localAuth_guard_1.LocalAuthGuard),
    __param(0, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(auth_dto_1.loginSchema))),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [auth_dto_1.loginDto, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logIn", null);
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Post)('log-out'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logOut", null);
__decorate([
    (0, common_1.Get)('refresh'),
    (0, common_1.UseGuards)(jwtRefresh_guard_1.JwtRefreshGuard),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.Get)('info'),
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "authenticate", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService,
        event_emitter_1.EventEmitter2])
], AuthController);
//# sourceMappingURL=auth.controller.js.map