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
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoiceService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
const kysely_1 = require("kysely");
const dbOrTx_1 = require("../shared/dbOrTx");
const product_service_1 = require("../products/product.service");
const postgres_1 = require("kysely/helpers/postgres");
const token_1 = require("../common/token");
const bankList_service_1 = require("../bank-list/bankList.service");
let InvoiceService = class InvoiceService {
    db;
    paginationService;
    productService;
    dbManager;
    tokenService;
    bankListService;
    baseFields = [
        'reference',
        'description',
        'status',
        'merchantStatus',
        'items',
        'totalAmount',
        'narration',
        'description',
        'paidAmount',
        'type',
        'name',
        'metadata',
        'customerReference',
        'merchantReference',
        'walletReference',
        'currency',
        'createdAt',
        'updatedAt',
    ];
    model = 'invoice';
    constructor(db, paginationService, productService, dbManager, tokenService, bankListService) {
        this.db = db;
        this.paginationService = paginationService;
        this.productService = productService;
        this.dbManager = dbManager;
        this.tokenService = tokenService;
        this.bankListService = bankListService;
    }
    async create(createInvoiceDto, publicMerchantUser) {
        const invoice = await this.dbManager.executeTx(this.db, async (trx) => await this.createTemplate(createInvoiceDto, { trx }, publicMerchantUser));
        return invoice;
    }
    async createTemplate(createInvoiceDto, options, merchantUser) {
        const trx = options.trx;
        const bankDetails = await this.bankListService.findOne(merchantUser.setting.bankListId);
        const data = {
            ...createInvoiceDto,
            narration: await this.tokenService.generateNarration(bankDetails.name, merchantUser.merchant.prefix),
            items: JSON.stringify(createInvoiceDto.items),
            totalAmount: createInvoiceDto.items.reduce((acc, item) => {
                return acc + item.price * item.quantity;
            }, 0),
            merchantReference: merchantUser.merchantReference,
            merchantStatus: merchantUser.setting.merchantStatusEnabled
                ? merchantUser.setting.merchantStatus?.[0]
                : null,
            reference: (0, ulid_1.ulid)(),
        };
        const stocks = createInvoiceDto.items.filter((item) => item.units !== null);
        if (stocks.length && createInvoiceDto.type === 'single') {
            const quantitiesToRemove = stocks.map((item) => ({
                ...item,
                quantity: -item.quantity,
            }));
            await this.productService.manageUnits(quantitiesToRemove, { trx });
        }
        return await trx
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
    }
    async findAll(options) {
        let query = this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .select((eb) => [
            (0, postgres_1.jsonObjectFrom)(eb
                .selectFrom('customer')
                .select(['customer.name'])
                .whereRef('customer.reference', '=', 'invoice.customerReference')).as('customer'),
        ]);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.status)
            query = query.where('status', '=', options.status);
        if (options.type)
            query = query.where('type', '=', options.type);
        if (options.merchantReference)
            query = query.where('merchantReference', '=', options.merchantReference);
        if (options.customerReference)
            query = query.where('customerReference', '=', options.customerReference);
        if (options.walletReference)
            query = query.where('walletReference', '=', options.walletReference);
        if (options.narration)
            query = query.where('narration', 'ilike', `%${options.narration}%`);
        if (options.name)
            query = query.where('name', 'ilike', `%${options.name}%`);
        if (options.description)
            query = query.where('description', 'ilike', `%${options.description}%`);
        if (options.currency)
            query = query.where('currency', '=', options.currency);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOnePublic(reference) {
        const invoice = await this.db
            .selectFrom(this.model)
            .where('narration', '=', reference)
            .where('status', '!=', 'paid')
            .select(this.baseFields)
            .select((eb) => [
            this.withCustomer(eb),
            this.withMerchant(eb),
            this.withSettings(eb),
            this.withTransactions(eb),
        ])
            .executeTakeFirst();
        if (!invoice)
            throw new common_1.NotFoundException(`invoice with ${reference} reference not found`);
        return invoice;
    }
    withCustomer(eb) {
        return (0, postgres_1.jsonObjectFrom)(eb
            .selectFrom('customer')
            .select(['customer.address', 'customer.email', 'customer.name', 'customer.phone'])
            .whereRef('customer.reference', '=', 'invoice.customerReference')).as('client');
    }
    withMerchant(eb) {
        return (0, postgres_1.jsonObjectFrom)(eb
            .selectFrom('merchant')
            .select(['merchant.publicKey'])
            .whereRef('merchant.reference', '=', 'invoice.merchantReference')).as('provider');
    }
    withTransactions(eb) {
        return (0, postgres_1.jsonArrayFrom)(eb
            .selectFrom('transaction')
            .select([
            'transaction.currency',
            'transaction.amount',
            'transaction.description',
            'transaction.action',
            'transaction.createdAt',
            'transaction.updatedAt',
        ])
            .whereRef('transaction.invoiceNarration', '=', 'invoice.narration')).as('payments');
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
            .whereRef('setting.merchantReference', '=', 'invoice.merchantReference')).as('profile');
    }
    async findOne(reference, query) {
        const invoice = await this.db
            .selectFrom(this.model)
            .$if(!!query?.merchantReference, (qb) => qb.where('invoice.merchantReference', '=', query.merchantReference))
            .$if(!!query?.walletReference, (qb) => qb.where('invoice.walletReference', '=', query.walletReference))
            .where((eb) => eb.or([eb('invoice.reference', '=', reference), eb('invoice.narration', '=', reference)]))
            .selectAll()
            .$if(!!query?.withCustomer, (qb) => qb.select((eb) => this.withCustomer(eb)))
            .$if(!!query?.withMerchant, (qb) => qb.select((eb) => this.withMerchant(eb)))
            .$if(!!query?.withTransaction, (qb) => qb.select((eb) => this.withTransactions(eb)))
            .executeTakeFirst();
        if (!invoice)
            throw new common_1.NotFoundException(`invoice with ${reference} reference not found`);
        return invoice;
    }
    async remove(reference, merchantReference) {
        const result = await this.db.transaction().execute(async (trx) => {
            const result = await trx
                .selectFrom(this.model)
                .select(this.baseFields)
                .where('merchantReference', '=', merchantReference)
                .where('reference', '=', reference)
                .where('status', '=', 'pending')
                .executeTakeFirst();
            if (!result)
                throw new common_1.NotFoundException(`invoice with ${reference} reference not found`);
            const stocks = result.items.filter((item) => item.units !== null);
            if (stocks.length) {
                await this.productService.manageUnits(stocks, { trx });
            }
            return await trx
                .deleteFrom(this.model)
                .where('reference', '=', result.reference)
                .returning(this.baseFields)
                .execute();
        });
        return result;
    }
    async getMerchant(publicKey) {
        const merchant = await this.db
            .selectFrom('merchant')
            .select(['merchant.reference'])
            .where('publicKey', '=', publicKey)
            .executeTakeFirst();
        if (!merchant)
            throw new common_1.BadRequestException('invalid public key');
        return merchant;
    }
    async getSettings(merchantReference) {
        const setting = await this.db
            .selectFrom('setting')
            .selectAll()
            .where('merchantReference', '=', merchantReference)
            .executeTakeFirst();
        if (!setting)
            throw new common_1.BadRequestException('invalid public key');
        return setting;
    }
    async update(reference, updateInvoiceDto, merchantUser, options) {
        const invoice = await this.findOne(reference, {
            merchantReference: merchantUser.merchantReference,
        });
        const conditions = {};
        if (updateInvoiceDto.description) {
            conditions.description = updateInvoiceDto.description;
        }
        if (updateInvoiceDto.totalAmount) {
            conditions.totalAmount = updateInvoiceDto.totalAmount;
        }
        if (updateInvoiceDto.items) {
            const stocks = invoice.items.filter((item) => item.units !== null);
            if (stocks.length) {
                const quantitiesToReStock = stocks.map((item) => ({
                    ...item,
                    quantity: item.quantity,
                }));
                await this.productService.manageUnits(quantitiesToReStock);
            }
            conditions.items = JSON.stringify(updateInvoiceDto.items);
            conditions.totalAmount = updateInvoiceDto.items.reduce((acc, item) => {
                return acc + item.price * item.quantity;
            }, 0);
            const stocksToRemove = updateInvoiceDto.items.filter((item) => item.units !== null);
            if (stocksToRemove.length) {
                const quantitiesToRemove = stocksToRemove.map((item) => ({
                    ...item,
                    quantity: -item.quantity,
                }));
                await this.productService.manageUnits(quantitiesToRemove);
            }
        }
        if (updateInvoiceDto.paidAmount) {
            conditions.paidAmount = (0, kysely_1.sql) `paid_amount + ${Number(updateInvoiceDto.paidAmount)}`;
        }
        if (updateInvoiceDto.status) {
            conditions.status = updateInvoiceDto.status;
        }
        if (updateInvoiceDto.name) {
            conditions.name = updateInvoiceDto.name;
        }
        if (updateInvoiceDto.merchantStatus) {
            if (invoice.status === 'pending') {
                throw new common_1.BadRequestException(`can't update merchant status for pending invoice`);
            }
            if (!merchantUser?.setting.merchantStatusEnabled)
                throw new common_1.BadRequestException(`merchant settings is required`);
            const statusAllowed = merchantUser.setting.merchantStatusEnabled &&
                merchantUser.setting.merchantStatus.includes(updateInvoiceDto.merchantStatus);
            if (!statusAllowed) {
                throw new common_1.BadRequestException('invalid merchant status');
            }
            conditions.merchantStatus = updateInvoiceDto.merchantStatus;
        }
        if (updateInvoiceDto.customerReference) {
            conditions.customerReference = updateInvoiceDto.customerReference;
        }
        const result = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('merchantReference', '=', merchantUser.merchantReference)
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`invoice with ${reference} reference not found`);
        return result;
    }
    async initiateTopUp(createInvoiceDto, options) {
        const invoice = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .insertInto(this.model)
            .values(createInvoiceDto)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return invoice;
    }
    async updateTopUp(reference, updateInvoiceDto) {
        const conditions = {};
        if (updateInvoiceDto.totalAmount) {
            conditions.totalAmount = updateInvoiceDto.totalAmount;
        }
        const result = await this.db
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('status', '=', 'pending')
            .where('walletReference', '=', updateInvoiceDto.walletReference)
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`invoice with ${reference} reference not found`);
        return result;
    }
};
exports.InvoiceService = InvoiceService;
exports.InvoiceService = InvoiceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        product_service_1.ProductService,
        dbOrTx_1.DbManager,
        token_1.TokenService,
        bankList_service_1.BankListService])
], InvoiceService);
//# sourceMappingURL=invoice.service.js.map