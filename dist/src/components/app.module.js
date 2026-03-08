"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const joi_1 = __importDefault(require("joi"));
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const config_1 = require("@nestjs/config");
const merchants_module_1 = require("./merchants/merchants.module");
const database_module_1 = require("../database/database.module");
const core_1 = require("@nestjs/core");
const logger_interceptor_1 = require("../logger/logger.interceptor");
const app_config_1 = require("../appConfig/app.config");
const auth_module_1 = require("./auth/auth.module");
const event_emitter_1 = require("@nestjs/event-emitter");
const shared_module_1 = require("./shared/shared.module");
const settings_module_1 = require("./settings/settings.module");
const transactions_module_1 = require("./transactions/transactions.module");
const wallet_module_1 = require("./wallet/wallet.module");
const product_module_1 = require("./products/product.module");
const email_providers_module_1 = require("./email-providers/email-providers.module");
const customer_module_1 = require("./customers/customer.module");
const invoice_module_1 = require("./invoices/invoice.module");
const notifications_module_1 = require("./notifications/notifications.module");
const categories_module_1 = require("./categories/categories.module");
const bankList_module_1 = require("./bank-list/bankList.module");
const schedule_1 = require("@nestjs/schedule");
const platform_module_1 = require("./platform/platform.module");
const action_module_1 = require("./action/action.module");
const http_exception_filter_1 = require("../exceptions/http-exception.filter");
const merchant_user_module_1 = require("./merchant-user/merchant-user.module");
const templates_module_1 = require("./templates/templates.module");
const tasks_module_1 = require("./tasks/tasks.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                validationSchema: joi_1.default.object(app_config_1.AppConfig),
            }),
            shared_module_1.SharedModule,
            event_emitter_1.EventEmitterModule.forRoot({
                delimiter: '.',
                maxListeners: 10,
                verboseMemoryLeak: false,
                ignoreErrors: false,
            }),
            merchants_module_1.MerchantsModule,
            database_module_1.DatabaseModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    connectionString: configService.get('DATABASE_URL'),
                }),
            }),
            auth_module_1.AuthModule,
            settings_module_1.SettingsModule,
            transactions_module_1.TransactionsModule,
            wallet_module_1.WalletModule,
            product_module_1.ProductModule,
            invoice_module_1.InvoiceModule,
            email_providers_module_1.EmailProvidersModule,
            customer_module_1.CustomerModule,
            templates_module_1.TemplatesModule,
            bankList_module_1.BankListModule,
            notifications_module_1.NotificationsModule,
            categories_module_1.CategoriesModule,
            schedule_1.ScheduleModule.forRoot(),
            tasks_module_1.TasksModule,
            platform_module_1.PlatformModule,
            action_module_1.ActionModule,
            merchant_user_module_1.MerchantUserModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
            { provide: core_1.APP_INTERCEPTOR, useClass: logger_interceptor_1.LoggerInterceptor },
            {
                provide: core_1.APP_FILTER,
                useClass: http_exception_filter_1.CatchAllFilter,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map