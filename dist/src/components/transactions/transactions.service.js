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
exports.TransactionsService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
const dbOrTx_1 = require("../shared/dbOrTx");
const postgres_1 = require("kysely/helpers/postgres");
const invoice_service_1 = require("../invoices/invoice.service");
const kysely_1 = require("kysely");
let TransactionsService = class TransactionsService {
    db;
    paginationService;
    dbManager;
    invoiceService;
    baseFields = [
        'reference',
        'createdAt',
        'updatedAt',
        'merchantReference',
        'action',
        'amount',
        'currency',
        'customerReference',
        'invoiceNarration',
        'resolution',
        'status',
        'metadata',
    ];
    model = 'transaction';
    constructor(db, paginationService, dbManager, invoiceService) {
        this.db = db;
        this.paginationService = paginationService;
        this.dbManager = dbManager;
        this.invoiceService = invoiceService;
    }
    async create(createTransactionDto, options) {
        const data = {
            ...createTransactionDto,
            reference: (0, ulid_1.ulid)(),
        };
        const transaction = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return transaction;
    }
    async findAll(options) {
        let query = this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .select((eb) => [
            (0, postgres_1.jsonObjectFrom)(eb
                .selectFrom('customer')
                .select(['customer.name'])
                .whereRef('customer.reference', '=', 'transaction.customerReference')).as('merchant'),
        ]);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.merchantReference)
            query = query.where('merchantReference', '=', options.merchantReference);
        if (options.action)
            query = query.where('action', '=', options.action);
        if (options.amount)
            query = query.where('amount', '=', options.amount);
        if (options.status)
            query = query.where('status', '=', options.status);
        if (options.resolution)
            query = query.where('resolution', '=', options.resolution);
        if (options.currency)
            query = query.where('currency', '=', options.currency);
        if (options.invoiceNarration)
            query = query.where('invoiceNarration', '=', options.invoiceNarration);
        if (options.customerReference)
            query = query.where('customerReference', '=', options.customerReference);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOne(reference, merchantReference) {
        const transaction = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .executeTakeFirst();
        if (!transaction)
            throw new common_1.NotFoundException(`transaction with ${reference} reference not found`);
        return transaction;
    }
    async update(reference, merchantReference, updateTransactionDto, options) {
        const conditions = {};
        if (updateTransactionDto.action) {
            conditions.action = updateTransactionDto.action;
        }
        if (updateTransactionDto.amount) {
            conditions.amount = updateTransactionDto.amount;
        }
        if (updateTransactionDto.resolution) {
            conditions.resolution = updateTransactionDto.resolution;
        }
        if (updateTransactionDto.status) {
            conditions.status = updateTransactionDto.status;
        }
        if (updateTransactionDto.invoiceNarration) {
            conditions.invoiceNarration = updateTransactionDto.invoiceNarration;
        }
        if (updateTransactionDto.customerReference) {
            conditions.customerReference = updateTransactionDto.customerReference;
        }
        if (updateTransactionDto.metadata) {
            if (updateTransactionDto.metadata.notificationCount) {
                conditions.metadata = (0, kysely_1.sql) `
          jsonb_set(
            metadata,
            '{notificationCount}',
            to_jsonb((COALESCE((metadata->>'notificationCount')::int, 0) + 1)),
            true
          )
          ||
          jsonb_build_object('lastModified', now())
        `;
            }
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
            throw new common_1.NotFoundException(`Transaction with ${reference} reference not found`);
        return result;
    }
    async createManualTransaction(createTransactionDto, merchantReference) {
        const invoice = await this.invoiceService.findOne(createTransactionDto.invoiceNarration, {
            merchantReference,
        });
        const data = {
            ...createTransactionDto,
            status: 'pending',
            action: 'credit',
            merchantReference,
            customerReference: invoice.customerReference,
            resolution: 'manual',
            reference: (0, ulid_1.ulid)(),
        };
        return this.create(data);
    }
    async remove(reference, merchantReference) {
        const result = await this.db
            .deleteFrom(this.model)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .where('status', '=', 'pending')
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`transaction with ${reference} reference not found`);
        return result;
    }
};
exports.TransactionsService = TransactionsService;
exports.TransactionsService = TransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        dbOrTx_1.DbManager,
        invoice_service_1.InvoiceService])
], TransactionsService);
//# sourceMappingURL=transactions.service.js.map