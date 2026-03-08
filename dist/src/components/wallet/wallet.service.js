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
exports.WalletService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const kysely_1 = require("kysely");
const pagination_1 = require("../shared/pagination");
const dbOrTx_1 = require("../shared/dbOrTx");
const invoice_service_1 = require("../invoices/invoice.service");
const merchants_service_1 = require("../merchants/merchants.service");
const token_1 = require("../common/token");
const bankList_service_1 = require("../bank-list/bankList.service");
let WalletService = class WalletService {
    db;
    paginationService;
    dbManager;
    invoiceService;
    merchantsService;
    tokenService;
    bankListService;
    baseFields = [
        'reference',
        'createdAt',
        'updatedAt',
        'merchantReference',
        'balance',
        'currency',
        'bonusBalance',
        'lienBalance',
    ];
    model = 'wallet';
    constructor(db, paginationService, dbManager, invoiceService, merchantsService, tokenService, bankListService) {
        this.db = db;
        this.paginationService = paginationService;
        this.dbManager = dbManager;
        this.invoiceService = invoiceService;
        this.merchantsService = merchantsService;
        this.tokenService = tokenService;
        this.bankListService = bankListService;
    }
    async create(createWalletDto, options) {
        const data = {
            ...createWalletDto,
            reference: (0, ulid_1.ulid)(),
        };
        const wallet = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return wallet;
    }
    async findAll(options) {
        let query = this.db.selectFrom(this.model).select(this.baseFields);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.merchantReference)
            query = query.where('merchantReference', '=', options.merchantReference);
        if (options.currency)
            query = query.where('currency', '=', options.currency);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        return await this.paginationService.paginate(query, {
            size: Number(options.size),
            page: Number(options.page),
        });
    }
    async findOne(reference) {
        const wallet = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where((eb) => eb.or([eb('reference', '=', reference), eb('merchantReference', '=', reference)]))
            .executeTakeFirst();
        if (!wallet)
            throw new common_1.NotFoundException(`wallet with ${reference} reference not found`);
        return wallet;
    }
    async initiateFundWallet(fundWalletDto, merchantReference, options, walletDetails) {
        const wallet = walletDetails ?? (await this.findOne(merchantReference));
        const topUpMerchant = await this.merchantsService.findOne('TOPUP');
        const bankDetails = await this.bankListService.findOne(topUpMerchant.setting.bankListId);
        const data = {
            narration: await this.tokenService.generateNarration(bankDetails.name, topUpMerchant.prefix),
            merchantReference: topUpMerchant.reference,
            reference: (0, ulid_1.ulid)(),
            type: 'funding',
            items: [],
            description: 'Top up wallet',
            walletReference: wallet.reference,
            ...fundWalletDto,
        };
        const invoice = await this.invoiceService.initiateTopUp(data, options);
        return invoice;
    }
    async updateFundWallet(reference, merchantReference, fundWalletDto) {
        const wallet = await this.findOne(merchantReference);
        const data = {
            walletReference: wallet.reference,
            totalAmount: fundWalletDto.totalAmount,
        };
        return await this.invoiceService.updateTopUp(reference, data);
    }
    async update(reference, merchantReference, updateWalletDto, options) {
        const conditions = {};
        if (updateWalletDto.balance) {
            conditions.balance = (0, kysely_1.sql) `balance + ${Number(updateWalletDto.balance)}`;
        }
        if (updateWalletDto.bonusBalance) {
            conditions.bonusBalance = (0, kysely_1.sql) `bonusBalance + ${Number(updateWalletDto.bonusBalance)}`;
        }
        if (updateWalletDto.lienBalance) {
            conditions.lienBalance = (0, kysely_1.sql) `lienBalance + ${Number(updateWalletDto.lienBalance)}`;
        }
        const result = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('reference', '=', reference)
            .where('merchantReference', '=', merchantReference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`Wallet with ${reference} reference not found`);
        return result;
    }
    async fundingHistory(query, merchantReference) {
        const wallet = await this.findOne(merchantReference);
        const options = {
            ...query,
            walletReference: wallet.reference,
        };
        const history = await this.invoiceService.findAll(options);
        return history;
    }
    async findFunding(reference, merchantReference) {
        const wallet = await this.findOne(merchantReference);
        return this.invoiceService.findOne(reference, {
            walletReference: wallet.reference,
        });
    }
};
exports.WalletService = WalletService;
exports.WalletService = WalletService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        dbOrTx_1.DbManager,
        invoice_service_1.InvoiceService,
        merchants_service_1.MerchantsService,
        token_1.TokenService,
        bankList_service_1.BankListService])
], WalletService);
//# sourceMappingURL=wallet.service.js.map