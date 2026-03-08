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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateService = void 0;
const common_1 = require("@nestjs/common");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
const ulid_1 = require("ulid");
const invoice_service_1 = require("../invoices/invoice.service");
const postgres_1 = require("kysely/helpers/postgres");
const customer_service_1 = require("../customers/customer.service");
const joi_1 = __importDefault(require("joi"));
const merchants_service_1 = require("../merchants/merchants.service");
const nextRunDate_1 = require("../tasks/nextRunDate");
const dbOrTx_1 = require("../shared/dbOrTx");
let TemplateService = class TemplateService {
    db;
    paginationService;
    invoiceService;
    customerService;
    merchantService;
    nextRunAt;
    dbManager;
    baseFields = [
        'reference',
        'description',
        'interval',
        'type',
        'unit',
        'nextSendAt',
        'currency',
        'status',
        'items',
        'customerReference',
        'merchantReference',
        'currency',
        'metadata',
        'createdAt',
        'updatedAt',
    ];
    model = 'template';
    constructor(db, paginationService, invoiceService, customerService, merchantService, nextRunAt, dbManager) {
        this.db = db;
        this.paginationService = paginationService;
        this.invoiceService = invoiceService;
        this.customerService = customerService;
        this.merchantService = merchantService;
        this.nextRunAt = nextRunAt;
        this.dbManager = dbManager;
    }
    async create(createTemplateDto, merchantUser) {
        let nextSendAt = null;
        let metadata = {};
        if (createTemplateDto.type === 'multiple') {
            metadata = { name: createTemplateDto.name };
            delete createTemplateDto.name;
        }
        if (createTemplateDto.interval) {
            nextSendAt = this.nextRunAt
                .getNextRunDate(createTemplateDto.interval, createTemplateDto.unit)
                .toDate();
        }
        const data = await this.db
            .insertInto(this.model)
            .values({
            ...createTemplateDto,
            metadata,
            nextSendAt: nextSendAt,
            items: JSON.stringify(createTemplateDto.items),
            reference: `TMP-${(0, ulid_1.ulid)()}`,
            merchantReference: merchantUser.merchantReference,
        })
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return data;
    }
    async findAll(options) {
        let query = this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .select((eb) => [
            (0, postgres_1.jsonObjectFrom)(eb
                .selectFrom('customer')
                .select(['customer.name'])
                .whereRef('customer.reference', '=', 'template.customerReference')).as('customer'),
        ]);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.merchantReference)
            query = query.where('merchantReference', '=', options.merchantReference);
        if (options.interval)
            query = query.where('interval', '=', options.interval);
        if (options.type)
            query = query.where('type', '=', options.type);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        if (options.status)
            query = query.where('status', '=', options.status);
        if (options.nextSendAt)
            query = query.where('nextSendAt', '=', options.nextSendAt);
        if (options.nextSendAtFrom)
            query = query.where('nextSendAt', '>=', options.nextSendAtFrom);
        if (options.nextSendAtTo)
            query = query.where('nextSendAt', '<=', options.nextSendAtTo);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOne(reference, merchantReference) {
        const template = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .executeTakeFirst();
        if (!template)
            throw new common_1.NotFoundException(`template with ${reference} reference not found`);
        return template;
    }
    withMerchant(eb) {
        return (0, postgres_1.jsonObjectFrom)(eb
            .selectFrom('merchant')
            .select(['merchant.publicKey'])
            .whereRef('merchant.reference', '=', 'template.merchantReference')).as('provider');
    }
    withSettings(eb) {
        return (0, postgres_1.jsonObjectFrom)(eb
            .selectFrom('setting')
            .select([
            'setting.customerAddress',
            'setting.customerEmail',
            'setting.customerName',
            'setting.customerPhone',
            'setting.whatsapp',
            'setting.twitter',
            'setting.instagram',
            'setting.accountName',
            'setting.accountNumber',
            'setting.primaryColor',
            'setting.secondaryColor',
            'setting.termsAndConditions',
        ])
            .whereRef('setting.merchantReference', '=', 'template.merchantReference')).as('profile');
    }
    async findOnePublic(reference) {
        const template = await this.db
            .selectFrom(this.model)
            .where('type', '=', 'multiple')
            .where('status', '=', 'active')
            .where('reference', '=', reference)
            .select(this.baseFields)
            .select((eb) => [this.withMerchant(eb), this.withSettings(eb)])
            .executeTakeFirst();
        if (!template)
            throw new common_1.NotFoundException(`template with ${reference} reference not found`);
        return template;
    }
    async publicUpdate(reference, updateTemplateDto, publicKey) {
        const template = await this.findOnePublic(reference);
        const merchant = await this.merchantService.findOne(template.merchantReference, publicKey);
        const profile = template.profile;
        const requireCustomerFields = joi_1.default.object({
            name: profile.customerName ? joi_1.default.string().required() : joi_1.default.string(),
            email: profile.customerEmail ? joi_1.default.string().required() : joi_1.default.string(),
            phone: profile.customerPhone ? joi_1.default.string().required() : joi_1.default.string(),
            address: profile.customerAddress ? joi_1.default.string().required() : joi_1.default.string(),
        });
        const { error } = requireCustomerFields.validate(updateTemplateDto);
        if (error)
            throw new common_1.BadRequestException(error.message);
        const result = await this.db.transaction().execute(async (trx) => {
            const customer = await this.customerService.create(updateTemplateDto, {
                merchantReference: template.merchantReference,
            }, { trx });
            const invoiceData = {
                customerReference: customer.reference,
                description: template.description,
                type: 'single',
                items: template.items,
                metadata: { multipleId: template.reference },
            };
            console.log({ merchant });
            return await this.invoiceService.createTemplate(invoiceData, { trx }, {
                merchantReference: template.merchantReference,
                setting: {
                    bankListId: merchant.setting.bankListId,
                },
                merchant,
            });
        });
        return result.narration;
    }
    async update(reference, merchantReference, updateTemplateDto, options) {
        const conditions = {};
        if (updateTemplateDto.description) {
            conditions.description = updateTemplateDto.description;
        }
        if (updateTemplateDto.status) {
            conditions.status = updateTemplateDto.status;
        }
        if (updateTemplateDto.items) {
            conditions.items = JSON.stringify(updateTemplateDto.items);
        }
        if (updateTemplateDto.unit) {
            conditions.unit = updateTemplateDto.unit;
        }
        if (updateTemplateDto.nextSendAt) {
            conditions.nextSendAt = updateTemplateDto.nextSendAt;
        }
        if (updateTemplateDto.interval) {
            conditions.interval = updateTemplateDto.interval;
        }
        if (updateTemplateDto.type) {
            conditions.type = updateTemplateDto.type;
        }
        const result = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.BadRequestException(`product with ${reference} reference not found`);
        return result;
    }
    async remove(reference, merchantReference) {
        const result = await this.db
            .deleteFrom(this.model)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .execute();
        if (!result)
            throw new common_1.NotFoundException(`template with ${reference} reference not found`);
        return result;
    }
};
exports.TemplateService = TemplateService;
exports.TemplateService = TemplateService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        invoice_service_1.InvoiceService,
        customer_service_1.CustomerService,
        merchants_service_1.MerchantsService,
        nextRunDate_1.NextRunAt,
        dbOrTx_1.DbManager])
], TemplateService);
//# sourceMappingURL=templates.service.js.map