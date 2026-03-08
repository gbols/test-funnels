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
exports.InvoiceController = void 0;
const common_1 = require("@nestjs/common");
const invoice_service_1 = require("./invoice.service");
const invoice_dto_1 = require("./invoice.dto");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let InvoiceController = class InvoiceController {
    invoiceService;
    constructor(invoiceService) {
        this.invoiceService = invoiceService;
    }
    async create(createInvoiceDto, merchantUser) {
        const data = await this.invoiceService.create(createInvoiceDto, merchantUser);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'invoice successfully created',
            data,
        };
    }
    async findAll(query, merchantReference) {
        const data = await this.invoiceService.findAll({ ...query, merchantReference });
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'invoices successfully retrieved',
            data,
        };
    }
    async findOne(reference, query, merchantReference) {
        const data = await this.invoiceService.findOne(reference, { ...query, merchantReference });
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'invoice successfully retrieved',
            data,
        };
    }
    async findOnePublic(reference) {
        const data = await this.invoiceService.findOnePublic(reference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'invoice successfully retrieved',
            data,
        };
    }
    async update(reference, merchantUser, updateInvoiceDto) {
        const data = await this.invoiceService.update(reference, updateInvoiceDto, merchantUser);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'invoice successfully updated',
            data,
        };
    }
    async delete(reference, merchantReference) {
        const data = await this.invoiceService.remove(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'invoice successfully deleted',
            data,
        };
    }
};
exports.InvoiceController = InvoiceController;
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(invoice_dto_1.createInvoiceSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], InvoiceController.prototype, "create", null);
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)(new validation_pipe_1.ValidationPipe(invoice_dto_1.queryInvoiceSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], InvoiceController.prototype, "findAll", null);
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Get)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String]),
    __metadata("design:returntype", Promise)
], InvoiceController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('public/:reference'),
    __param(0, (0, common_1.Param)('reference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], InvoiceController.prototype, "findOnePublic", null);
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Patch)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)()),
    __param(2, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(invoice_dto_1.updateInvoiceSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], InvoiceController.prototype, "update", null);
__decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Delete)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], InvoiceController.prototype, "delete", null);
exports.InvoiceController = InvoiceController = __decorate([
    (0, common_1.Controller)('invoices'),
    __metadata("design:paramtypes", [invoice_service_1.InvoiceService])
], InvoiceController);
//# sourceMappingURL=invoice.controller.js.map