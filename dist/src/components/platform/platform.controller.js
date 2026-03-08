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
exports.PlatformController = void 0;
const common_1 = require("@nestjs/common");
const platform_service_1 = require("./platform.service");
const platform_dto_1 = require("./platform.dto");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let PlatformController = class PlatformController {
    platformService;
    constructor(platformService) {
        this.platformService = platformService;
    }
    async create(merchantReference, createPlatformDto) {
        const data = await this.platformService.create(createPlatformDto, merchantReference);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'platform successfully created',
            data,
        };
    }
    async findAll(query, merchantReference) {
        const data = await this.platformService.findAll({ ...query, merchantReference });
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'platforms successfully retrieved',
            data,
        };
    }
    async findOne(reference, merchantReference) {
        const data = await this.platformService.findOne(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'platform successfully retrieved',
            data,
        };
    }
    async update(reference, merchantReference, updatePlatformDto) {
        const data = await this.platformService.update(reference, merchantReference, updatePlatformDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'platform successfully updated',
            data,
        };
    }
    async remove(reference, merchantReference) {
        const data = await this.platformService.remove(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'platform successfully deleted',
            data,
        };
    }
};
exports.PlatformController = PlatformController;
__decorate([
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)(),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(1, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(platform_dto_1.createPlatformSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PlatformController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)(new validation_pipe_1.ValidationPipe(platform_dto_1.queryPlatformSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], PlatformController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], PlatformController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(2, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(platform_dto_1.updatePlatformSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], PlatformController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], PlatformController.prototype, "remove", null);
exports.PlatformController = PlatformController = __decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('platforms'),
    __metadata("design:paramtypes", [platform_service_1.PlatformService])
], PlatformController);
//# sourceMappingURL=platform.controller.js.map