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
exports.MerchantUserController = void 0;
const common_1 = require("@nestjs/common");
const merchant_user_service_1 = require("./merchant-user.service");
const merchant_user_dto_1 = require("./merchant-user.dto");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const event_emitter_1 = require("@nestjs/event-emitter");
const merchant_created_event_1 = require("../auth/events/merchant-created.event");
let MerchantUserController = class MerchantUserController {
    merchantUserService;
    eventEmitter;
    constructor(merchantUserService, eventEmitter) {
        this.merchantUserService = merchantUserService;
        this.eventEmitter = eventEmitter;
    }
    async create(createMerchantUserDto, merchantReference) {
        const data = await this.merchantUserService.create(createMerchantUserDto, merchantReference);
        const { email, password, ...rest } = data;
        this.eventEmitter.emit('merchant-user.created', new merchant_created_event_1.MerchantCreatedEvent({ email, password }));
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'merchant user successfully created',
            data: rest,
        };
    }
    async findAll(merchantReference, query) {
        const data = await this.merchantUserService.findAll({ ...query, merchantReference });
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant users successfully retrieved',
            data,
        };
    }
    async findOne(reference) {
        const data = await this.merchantUserService.findOne(reference);
        data.password = '';
        data.refreshTokenVersion = 0;
        data.accessTokenVersion = 0;
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant user successfully retrieved',
            data,
        };
    }
    async update(reference, merchantReference, updateMerchantUserDto) {
        const data = await this.merchantUserService.update(reference, merchantReference, updateMerchantUserDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant user successfully updated',
            data,
        };
    }
    async remove(reference, merchantReference) {
        const data = await this.merchantUserService.remove(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant user successfully deleted',
            data,
        };
    }
};
exports.MerchantUserController = MerchantUserController;
__decorate([
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(merchant_user_dto_1.createMerchantUserSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], MerchantUserController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(1, (0, common_1.Query)(new validation_pipe_1.ValidationPipe(merchant_user_dto_1.queryMerchantUserSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], MerchantUserController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MerchantUserController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(2, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(merchant_user_dto_1.updateMerchantUserSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], MerchantUserController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], MerchantUserController.prototype, "remove", null);
exports.MerchantUserController = MerchantUserController = __decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('merchant-user'),
    __metadata("design:paramtypes", [merchant_user_service_1.MerchantUserService,
        event_emitter_1.EventEmitter2])
], MerchantUserController);
//# sourceMappingURL=merchant-user.controller.js.map