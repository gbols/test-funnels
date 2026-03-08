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
exports.CustomerController = void 0;
const common_1 = require("@nestjs/common");
const customer_service_1 = require("./customer.service");
const customer_dto_1 = require("./customer.dto");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let CustomerController = class CustomerController {
    CustomerService;
    constructor(CustomerService) {
        this.CustomerService = CustomerService;
    }
    async create(createCustomerDto, merchantUser) {
        const data = await this.CustomerService.create(createCustomerDto, merchantUser);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'customer successfully created',
            data,
        };
    }
    async findAll(query, merchantReference) {
        const data = await this.CustomerService.findAll({ ...query, merchantReference });
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'customers successfully retrieved',
            data,
        };
    }
    async findOne(reference, merchantReference) {
        const data = await this.CustomerService.findOne(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'customer successfully retrieved',
            data,
        };
    }
    async update(reference, merchantReference, updateCustomerDto) {
        const data = await this.CustomerService.update(reference, merchantReference, updateCustomerDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'customer successfully updated',
            data,
        };
    }
    async remove(reference, merchantReference) {
        const data = await this.CustomerService.remove(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'customer successfully deleted',
            data,
        };
    }
};
exports.CustomerController = CustomerController;
__decorate([
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(customer_dto_1.createCustomerSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)(new validation_pipe_1.ValidationPipe(customer_dto_1.queryCustomerSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(2, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(customer_dto_1.updateCustomerSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "remove", null);
exports.CustomerController = CustomerController = __decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('customers'),
    __metadata("design:paramtypes", [customer_service_1.CustomerService])
], CustomerController);
//# sourceMappingURL=customer.controller.js.map