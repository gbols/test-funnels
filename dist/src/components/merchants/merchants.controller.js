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
exports.MerchantsController = void 0;
const common_1 = require("@nestjs/common");
const merchants_service_1 = require("./merchants.service");
const merchant_dto_1 = require("./merchant.dto");
const validation_pipe_1 = require("../../pipes/validation.pipe");
let MerchantsController = class MerchantsController {
    merchantsService;
    constructor(merchantsService) {
        this.merchantsService = merchantsService;
    }
    async create(createMerchantDto) {
        const data = await this.merchantsService.create(createMerchantDto);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'merchant successfully created',
            data,
        };
    }
    async findAll(query) {
        const data = await this.merchantsService.findAll(query);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'merchants successfully retrieved',
            data,
        };
    }
    async findOne(reference) {
        const data = await this.merchantsService.findOne(reference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant successfully retrieved',
            data,
        };
    }
    async update(reference, updateMerchantDto) {
        const data = await this.merchantsService.update(reference, updateMerchantDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant successfully updated',
            data,
        };
    }
    async remove(reference) {
        const data = await this.merchantsService.remove(reference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'merchant successfully deleted',
            data,
        };
    }
};
exports.MerchantsController = MerchantsController;
__decorate([
    (0, common_1.HttpCode)(201),
    (0, common_1.Post)(),
    (0, common_1.UsePipes)(new validation_pipe_1.ValidationPipe(merchant_dto_1.createMerchantSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MerchantsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UsePipes)(new validation_pipe_1.ValidationPipe(merchant_dto_1.queryMerchantSchema)),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MerchantsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MerchantsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(merchant_dto_1.updateMerchantSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], MerchantsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MerchantsController.prototype, "remove", null);
exports.MerchantsController = MerchantsController = __decorate([
    (0, common_1.Controller)('merchants'),
    __metadata("design:paramtypes", [merchants_service_1.MerchantsService])
], MerchantsController);
//# sourceMappingURL=merchants.controller.js.map