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
exports.WalletController = void 0;
const common_1 = require("@nestjs/common");
const wallet_service_1 = require("./wallet.service");
const jwtAuth_guard_1 = require("../auth/jwtAuth.guard");
const wallet_dto_1 = require("./wallet.dto");
const validation_pipe_1 = require("../../pipes/validation.pipe");
const invoice_dto_1 = require("../invoices/invoice.dto");
const merchant_user_decorator_1 = require("../common/merchant-user.decorator");
let WalletController = class WalletController {
    walletService;
    constructor(walletService) {
        this.walletService = walletService;
    }
    async findAll(query, merchantReference) {
        const data = await this.walletService.fundingHistory(query, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'wallets funding history successfully retrieved',
            data,
        };
    }
    async findFunding(reference, merchantReference) {
        const data = await this.walletService.findFunding(reference, merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'wallet funding history successfully retrieved',
            data,
        };
    }
    async findOne(merchantReference) {
        const data = await this.walletService.findOne(merchantReference);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'wallet successfully retrieved',
            data,
        };
    }
    async initiateFundWallet(fundWalletDto, merchantReference) {
        const data = await this.walletService.initiateFundWallet(fundWalletDto, merchantReference);
        return {
            statusCode: common_1.HttpStatus.CREATED,
            message: 'wallet funding initiated',
            data,
        };
    }
    async updateFundWallet(fundWalletDto, reference, merchantReference) {
        const data = await this.walletService.updateFundWallet(reference, merchantReference, fundWalletDto);
        return {
            statusCode: common_1.HttpStatus.OK,
            message: 'wallet funding updated',
            data,
        };
    }
};
exports.WalletController = WalletController;
__decorate([
    (0, common_1.Get)('fund'),
    __param(0, (0, common_1.Query)(new validation_pipe_1.ValidationPipe(invoice_dto_1.queryInvoiceSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('fund/:reference'),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "findFunding", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "findOne", null);
__decorate([
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)('fund'),
    __param(0, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(wallet_dto_1.fundWalletSchema))),
    __param(1, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "initiateFundWallet", null);
__decorate([
    (0, common_1.Patch)('/fund/:reference'),
    __param(0, (0, common_1.Body)(new validation_pipe_1.ValidationPipe(wallet_dto_1.fundWalletSchema))),
    __param(1, (0, common_1.Param)('reference')),
    __param(2, (0, merchant_user_decorator_1.MerchantUser)('merchantReference')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "updateFundWallet", null);
exports.WalletController = WalletController = __decorate([
    (0, common_1.UseGuards)(jwtAuth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('wallets'),
    __metadata("design:paramtypes", [wallet_service_1.WalletService])
], WalletController);
//# sourceMappingURL=wallet.controller.js.map