"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksModule = void 0;
const common_1 = require("@nestjs/common");
const tasks_service_1 = require("./tasks.service");
const email_providers_module_1 = require("../email-providers/email-providers.module");
const tasks_listeners_1 = require("./tasks.listeners");
const shared_module_1 = require("../shared/shared.module");
const merchants_service_1 = require("../merchants/merchants.service");
const wallet_service_1 = require("../wallet/wallet.service");
const transactions_service_1 = require("../transactions/transactions.service");
const invoice_service_1 = require("../invoices/invoice.service");
const action_service_1 = require("../action/action.service");
const bankList_service_1 = require("../bank-list/bankList.service");
const product_service_1 = require("../products/product.service");
const customer_service_1 = require("../customers/customer.service");
const merchant_user_service_1 = require("../merchant-user/merchant-user.service");
const platform_service_1 = require("../platform/platform.service");
const token_1 = require("../common/token");
const sendRecurringInvoice_1 = require("./sendRecurringInvoice");
const templates_module_1 = require("../templates/templates.module");
const nextRunDate_1 = require("./nextRunDate");
let TasksModule = class TasksModule {
};
exports.TasksModule = TasksModule;
exports.TasksModule = TasksModule = __decorate([
    (0, common_1.Module)({
        imports: [shared_module_1.SharedModule, email_providers_module_1.EmailProvidersModule, templates_module_1.TemplatesModule],
        providers: [
            tasks_service_1.TasksService,
            product_service_1.ProductService,
            tasks_listeners_1.TaskEventListeners,
            merchants_service_1.MerchantsService,
            merchant_user_service_1.MerchantUserService,
            token_1.TokenService,
            platform_service_1.PlatformService,
            wallet_service_1.WalletService,
            transactions_service_1.TransactionsService,
            invoice_service_1.InvoiceService,
            customer_service_1.CustomerService,
            action_service_1.ActionService,
            bankList_service_1.BankListService,
            sendRecurringInvoice_1.SendRecurringInvoiceService,
            nextRunDate_1.NextRunAt,
        ],
        exports: [],
    })
], TasksModule);
//# sourceMappingURL=tasks.module.js.map