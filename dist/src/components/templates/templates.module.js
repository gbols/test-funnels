"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplatesModule = void 0;
const common_1 = require("@nestjs/common");
const templates_service_1 = require("./templates.service");
const templates_controller_1 = require("./templates.controller");
const invoice_module_1 = require("../invoices/invoice.module");
const customer_module_1 = require("../customers/customer.module");
const merchants_module_1 = require("../merchants/merchants.module");
const nextRunDate_1 = require("../tasks/nextRunDate");
let TemplatesModule = class TemplatesModule {
};
exports.TemplatesModule = TemplatesModule;
exports.TemplatesModule = TemplatesModule = __decorate([
    (0, common_1.Module)({
        imports: [invoice_module_1.InvoiceModule, customer_module_1.CustomerModule, merchants_module_1.MerchantsModule],
        controllers: [templates_controller_1.TemplatesController],
        providers: [templates_service_1.TemplateService, nextRunDate_1.NextRunAt],
        exports: [templates_service_1.TemplateService],
    })
], TemplatesModule);
//# sourceMappingURL=templates.module.js.map