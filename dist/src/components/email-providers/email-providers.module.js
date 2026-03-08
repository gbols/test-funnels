"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailProvidersModule = void 0;
const common_1 = require("@nestjs/common");
const email_providers_service_1 = require("./email-providers.service");
const email_providers_controller_1 = require("./email-providers.controller");
const merchants_module_1 = require("../merchants/merchants.module");
const transactions_module_1 = require("../transactions/transactions.module");
const bank_parser_service_1 = require("./bank-parser.service");
const settings_module_1 = require("../settings/settings.module");
let EmailProvidersModule = class EmailProvidersModule {
};
exports.EmailProvidersModule = EmailProvidersModule;
exports.EmailProvidersModule = EmailProvidersModule = __decorate([
    (0, common_1.Module)({
        imports: [merchants_module_1.MerchantsModule, transactions_module_1.TransactionsModule, settings_module_1.SettingsModule],
        controllers: [email_providers_controller_1.EmailProvidersController],
        providers: [email_providers_service_1.EmailProvidersService, bank_parser_service_1.BanksParserService],
        exports: [email_providers_service_1.EmailProvidersService],
    })
], EmailProvidersModule);
//# sourceMappingURL=email-providers.module.js.map