"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoiceModule = void 0;
const common_1 = require("@nestjs/common");
const invoice_service_1 = require("./invoice.service");
const invoice_controller_1 = require("./invoice.controller");
const product_module_1 = require("../products/product.module");
const customer_module_1 = require("../customers/customer.module");
const token_1 = require("../common/token");
const bankList_module_1 = require("../bank-list/bankList.module");
const merchant_user_module_1 = require("../merchant-user/merchant-user.module");
let InvoiceModule = class InvoiceModule {
};
exports.InvoiceModule = InvoiceModule;
exports.InvoiceModule = InvoiceModule = __decorate([
    (0, common_1.Module)({
        imports: [product_module_1.ProductModule, customer_module_1.CustomerModule, bankList_module_1.BankListModule, merchant_user_module_1.MerchantUserModule],
        exports: [invoice_service_1.InvoiceService],
        controllers: [invoice_controller_1.InvoiceController],
        providers: [invoice_service_1.InvoiceService, token_1.TokenService],
    })
], InvoiceModule);
//# sourceMappingURL=invoice.module.js.map