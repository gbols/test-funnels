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
exports.MerchantsService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
const config_1 = require("@nestjs/config");
const dbOrTx_1 = require("../shared/dbOrTx");
const postgres_1 = require("kysely/helpers/postgres");
let MerchantsService = class MerchantsService {
    db;
    paginationService;
    configService;
    dbManager;
    baseFields = [
        'reference',
        'tin',
        'tinVerificationStatus',
        'prefix',
        'referralCode',
        'refereeFunded',
        'registrationCertificate',
        'businessRegistrationNumberVerificationStatus',
        'tinVerificationStatus',
        'termsAndConditions',
        'businessName',
        'businessType',
        'businessRegistrationNumber',
        'createdAt',
        'updatedAt',
    ];
    model = 'merchant';
    constructor(db, paginationService, configService, dbManager) {
        this.db = db;
        this.paginationService = paginationService;
        this.configService = configService;
        this.dbManager = dbManager;
    }
    async create(createMerchantDto, options) {
        const referralCode = createMerchantDto?.referralCode;
        if (referralCode) {
            const codeFromMerchant = await this.db
                .selectFrom(this.model)
                .select('referralCode')
                .where('prefix', '=', referralCode)
                .executeTakeFirst();
            if (!codeFromMerchant)
                throw new common_1.BadRequestException('Invalid referral code');
        }
        const data = {
            ...createMerchantDto,
            prefix: createMerchantDto.prefix.toUpperCase(),
            reference: (0, ulid_1.ulid)(),
        };
        const merchant = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return merchant;
    }
    async findAll(options) {
        let query = this.db.selectFrom(this.model).select(this.baseFields);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.prefix)
            query = query.where('prefix', '=', options.prefix);
        if (options.businessName)
            query = query.where('businessName', '=', options.businessName);
        if (options.businessRegistrationNumber)
            query = query.where('businessRegistrationNumber', '=', options.businessRegistrationNumber);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOne(reference, publicKey) {
        const merchant = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .$if(!!publicKey, (qb) => qb.where('publicKey', '=', publicKey))
            .where((eb) => eb.or([eb('reference', '=', reference), eb('prefix', '=', reference)]))
            .select((eb) => [
            (0, postgres_1.jsonObjectFrom)(eb
                .selectFrom('setting')
                .select([
                'setting.email',
                'setting.emailSync',
                'setting.merchantStatusEnabled',
                'setting.merchantStatus',
                'setting.reference',
                'setting.bankListId',
            ])
                .whereRef('merchant.reference', '=', 'setting.merchantReference')).as('setting'),
        ])
            .executeTakeFirst();
        if (!merchant) {
            throw new common_1.NotFoundException(`Merchant with ${reference} reference not found`);
        }
        return merchant;
    }
    async update(reference, updateMerchantDto, options) {
        const conditions = {};
        if (updateMerchantDto.businessName) {
            conditions.businessName = updateMerchantDto.businessName;
        }
        if (updateMerchantDto.registrationCertificate) {
            conditions.registrationCertificate = updateMerchantDto.registrationCertificate;
        }
        if (updateMerchantDto.businessRegistrationNumber) {
            conditions.businessRegistrationNumber = updateMerchantDto.businessRegistrationNumber;
        }
        const result = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`Merchant with ${reference} reference not found`);
        return result;
    }
    async remove(reference) {
        const merchant = await this.db
            .deleteFrom(this.model)
            .where('reference', '=', reference)
            .returningAll()
            .executeTakeFirst();
        if (!merchant)
            throw new common_1.NotFoundException(`Merchant with ${reference} reference not found`);
        return merchant;
    }
};
exports.MerchantsService = MerchantsService;
exports.MerchantsService = MerchantsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        config_1.ConfigService,
        dbOrTx_1.DbManager])
], MerchantsService);
//# sourceMappingURL=merchants.service.js.map