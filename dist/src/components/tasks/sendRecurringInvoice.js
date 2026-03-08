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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var SendRecurringInvoiceService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendRecurringInvoiceService = void 0;
const common_1 = require("@nestjs/common");
const invoice_service_1 = require("../invoices/invoice.service");
const schedule_1 = require("@nestjs/schedule");
const templates_service_1 = require("../templates/templates.service");
const database_1 = require("../../database/database");
const merchants_service_1 = require("../merchants/merchants.service");
const nextRunDate_1 = require("./nextRunDate");
const dayjs_1 = __importDefault(require("dayjs"));
let SendRecurringInvoiceService = SendRecurringInvoiceService_1 = class SendRecurringInvoiceService {
    invoiceService;
    templateService;
    merchantService;
    db;
    nextRunAt;
    logger = new common_1.Logger(SendRecurringInvoiceService_1.name);
    constructor(invoiceService, templateService, merchantService, db, nextRunAt) {
        this.invoiceService = invoiceService;
        this.templateService = templateService;
        this.merchantService = merchantService;
        this.db = db;
        this.nextRunAt = nextRunAt;
    }
    onModuleInit() {
        this.logger.log('Starting job for sending recurring invoices... 💨💨💨💨💨💨');
    }
    async sendRecurringInvoice(page = 1, today = (0, dayjs_1.default)()) {
        const templates = await this.templateService.findAll({
            type: 'recurring',
            status: 'active',
            page,
            size: 1000,
            nextSendAtFrom: today.startOf('day').toDate(),
            nextSendAtTo: today.endOf('day').toDate(),
        });
        if (!templates.rows.length)
            return;
        for (const template of templates.rows) {
            try {
                const invoiceData = {
                    items: template.items,
                    description: template.description,
                    customerReference: template.customerReference,
                    type: 'single',
                    metadata: {
                        templateId: template.reference,
                        type: 'recurring',
                    },
                };
                const merchant = await this.merchantService.findOne(template.merchantReference);
                await this.db.transaction().execute(async (trx) => {
                    const invoice = await this.invoiceService.createTemplate(invoiceData, { trx }, {
                        merchantReference: template.merchantReference,
                        setting: {
                            bankListId: merchant.setting.bankListId,
                        },
                        merchant,
                    });
                    const templateUpdate = await this.templateService.update(template.reference, template.merchantReference, {
                        nextSendAt: this.nextRunAt
                            .getNextRunDate(template.interval, template.unit)
                            .toDate(),
                    }, { trx });
                    this.logger.log({ invoice, templateUpdate });
                });
                if (templates.meta.hasNextPage)
                    await this.sendRecurringInvoice(page++);
            }
            catch (error) {
                this.logger.error(error);
                continue;
            }
        }
    }
};
exports.SendRecurringInvoiceService = SendRecurringInvoiceService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_10AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SendRecurringInvoiceService.prototype, "sendRecurringInvoice", null);
exports.SendRecurringInvoiceService = SendRecurringInvoiceService = SendRecurringInvoiceService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [invoice_service_1.InvoiceService,
        templates_service_1.TemplateService,
        merchants_service_1.MerchantsService,
        database_1.KyselyDB,
        nextRunDate_1.NextRunAt])
], SendRecurringInvoiceService);
//# sourceMappingURL=sendRecurringInvoice.js.map