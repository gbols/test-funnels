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
exports.TransactionsController = void 0;
const common_1 = require("@nestjs/common");
const transactions_service_1 = require("./transactions.service");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const transaction_dto_1 = require("./transaction.dto");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let TransactionsController = class TransactionsController {
    transactionsService;
    constructor(transactionsService) {
        this.transactionsService = transactionsService;
    }
    async findAll(merchantReference, query) {
        const data = await this.transactionsService.findAll({ ...query, merchantReference });
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'transactions successfully retrieved',
            data,
        };
    }
    async findOne(reference, merchantReference) {
        const data = await this.transactionsService.findOne(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'transaction successfully retrieved',
            data,
        };
    }
    async updateOne(merchantReference, reference, updateTransactionDto) {
        const data = await this.transactionsService.update(reference, merchantReference, updateTransactionDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'transaction successfully updated',
            data,
        };
    }
    async create(merchantReference, createTransactionDto) {
        const data = await this.transactionsService.createManualTransaction(createTransactionDto, merchantReference);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'transaction successfully created',
            data,
        };
    }
    async remove(reference, merchantReference) {
        const data = await this.transactionsService.remove(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'transaction successfully deleted',
            data,
        };
    }
};
exports.TransactionsController = TransactionsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(1, (0, common_1.Query)(new validation_pipe_1.ValidationPipe(transaction_dto_1.queryTransactionSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':reference'),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(1, (0, common_1.Param)('reference')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "updateOne", null);
__decorate([
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)(),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __param(1, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(transaction_dto_1.createTransactionSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "create", null);
__decorate([
    (0, common_1.Delete)(':reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "remove", null);
exports.TransactionsController = TransactionsController = __decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('transactions'),
    __metadata("design:paramtypes", [transactions_service_1.TransactionsService])
], TransactionsController);
//# sourceMappingURL=transactions.controller.js.map