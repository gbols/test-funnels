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
exports.ProductController = void 0;
const common_1 = require("@nestjs/common");
const product_service_1 = require("./product.service");
const product_dto_1 = require("./product.dto");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let ProductController = class ProductController {
    productService;
    constructor(productService) {
        this.productService = productService;
    }
    async create(createProductDto, merchantUser) {
        const data = await this.productService.create(createProductDto, merchantUser);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'product successfully created',
            data,
        };
    }
    async findAll(query, merchantReference) {
        const data = await this.productService.findAll({ ...query, merchantReference });
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'products successfully retrieved',
            data,
        };
    }
    async findOne(reference, merchantReference) {
        const data = await this.productService.findOne(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'product successfully retrieved',
            data,
        };
    }
    async update(reference, merchantReference, updateProductDto) {
        const data = await this.productService.update(reference, merchantReference, updateProductDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'product successfully updated',
            data,
        };
    }
    async remove(reference, merchantReference) {
        const data = await this.productService.remove(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'product successfully deleted',
            data,
        };
    }
};
exports.ProductController = ProductController;
__decorate([
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(product_dto_1.createProductSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)(new validation_pipe_1.ValidationPipe(product_dto_1.queryProductSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(2, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(product_dto_1.updateProductSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "remove", null);
exports.ProductController = ProductController = __decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('products'),
    __metadata("design:paramtypes", [product_service_1.ProductService])
], ProductController);
//# sourceMappingURL=product.controller.js.map