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
exports.MerchantUserService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
const dbOrTx_1 = require("../shared/dbOrTx");
const postgres_1 = require("kysely/helpers/postgres");
const argon2_1 = __importDefault(require("argon2"));
const token_1 = require("../common/token");
let MerchantUserService = class MerchantUserService {
    db;
    paginationService;
    dbManager;
    tokenService;
    baseFields = [
        'reference',
        'firstName',
        'lastName',
        'merchantReference',
        'phone',
        'nin',
        'role',
        'status',
        'email',
        'createdAt',
        'updatedAt',
    ];
    model = 'merchantUser';
    constructor(db, paginationService, dbManager, tokenService) {
        this.db = db;
        this.paginationService = paginationService;
        this.dbManager = dbManager;
        this.tokenService = tokenService;
    }
    async create(createMerchantUserDto, merchantReference, options) {
        if (!createMerchantUserDto.password) {
            createMerchantUserDto.password = this.tokenService.generatePassword();
        }
        const data = {
            ...createMerchantUserDto,
            merchantReference,
            reference: (0, ulid_1.ulid)(),
        };
        const merchantUser = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .insertInto(this.model)
            .values({ ...data, password: await argon2_1.default.hash(data.password) })
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return { ...merchantUser, password: data.password };
    }
    async findAll(options) {
        let query = this.db.selectFrom(this.model).select(this.baseFields);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.status)
            query = query.where('status', '=', options.status);
        if (options.phone)
            query = query.where('phone', '=', options.phone);
        if (options.lastName)
            query = query.where('lastName', '=', options.lastName);
        if (options.firstName)
            query = query.where('firstName', '=', options.firstName);
        if (options.email)
            query = query.where('email', '=', options.email);
        if (options.merchantReference)
            query = query.where('merchantReference', '=', options.merchantReference);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOne(reference, role) {
        const merchantUser = await this.db
            .selectFrom(this.model)
            .select([...this.baseFields, 'password', 'refreshTokenVersion', 'accessTokenVersion'])
            .$if(!!role, (qb) => qb.where('role', '=', role))
            .where((eb) => eb.or([
            eb('reference', '=', reference),
            eb('email', '=', reference),
            eb('merchantReference', '=', reference),
        ]))
            .select((eb) => [
            (0, postgres_1.jsonObjectFrom)(eb
                .selectFrom('setting')
                .select(['emailSync', 'bankListId', 'merchantStatusEnabled', 'merchantStatus'])
                .whereRef('setting.merchantReference', '=', 'merchantUser.merchantReference'))
                .$notNull()
                .as('setting'),
            (0, postgres_1.jsonObjectFrom)(eb
                .selectFrom('merchant')
                .select(['prefix', 'referralCode', 'businessType'])
                .whereRef('merchantUser.merchantReference', '=', 'merchant.reference'))
                .$notNull()
                .as('merchant'),
        ])
            .executeTakeFirst();
        if (!merchantUser)
            throw new common_1.NotFoundException(`merchant user with ${reference} reference not found`);
        return merchantUser;
    }
    async update(reference, merchantReference, updateMerchantUserDto, options) {
        const conditions = {};
        console.log({ updateMerchantUserDto });
        if (updateMerchantUserDto.firstName) {
            conditions.firstName = updateMerchantUserDto.firstName;
        }
        if (updateMerchantUserDto.lastName) {
            conditions.lastName = updateMerchantUserDto.lastName;
        }
        if (updateMerchantUserDto.refreshTokenVersion) {
            conditions.refreshTokenVersion = updateMerchantUserDto.refreshTokenVersion;
        }
        if (updateMerchantUserDto.accessTokenVersion) {
            conditions.accessTokenVersion = updateMerchantUserDto.accessTokenVersion;
        }
        if (updateMerchantUserDto.status) {
            conditions.status = updateMerchantUserDto.status;
        }
        if (updateMerchantUserDto.phone) {
            conditions.phone = updateMerchantUserDto.phone;
        }
        if (updateMerchantUserDto.password) {
            conditions.password = updateMerchantUserDto.password;
        }
        console.log({ conditions });
        const result = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('reference', '=', reference)
            .$if(!!merchantReference, (qb) => qb.where('merchantReference', '=', merchantReference))
            .returningAll()
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`merchant user with ${reference} reference not found`);
        return result;
    }
    async remove(reference, merchantReference) {
        const merchantUser = await this.db
            .deleteFrom(this.model)
            .where('reference', '=', reference)
            .where('role', '!=', 'owner')
            .where('merchantReference', '=', merchantReference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!merchantUser)
            throw new common_1.NotFoundException(`merchant user with ${reference} reference not found`);
        return merchantUser;
    }
};
exports.MerchantUserService = MerchantUserService;
exports.MerchantUserService = MerchantUserService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        dbOrTx_1.DbManager,
        token_1.TokenService])
], MerchantUserService);
//# sourceMappingURL=merchant-user.service.js.map