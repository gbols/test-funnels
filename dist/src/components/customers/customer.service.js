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
exports.CustomerService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
const dbOrTx_1 = require("../shared/dbOrTx");
let CustomerService = class CustomerService {
    db;
    paginationService;
    dbManager;
    baseFields = [
        'reference',
        'name',
        'phone',
        'address',
        'consent',
        'email',
        'createdAt',
        'updatedAt',
    ];
    model = 'customer';
    constructor(db, paginationService, dbManager) {
        this.db = db;
        this.paginationService = paginationService;
        this.dbManager = dbManager;
    }
    async getMerchant(publicKey) {
        const merchant = await this.db
            .selectFrom('merchant')
            .selectAll()
            .where('publicKey', '=', publicKey)
            .executeTakeFirst();
        if (!merchant)
            throw new common_1.BadRequestException('invalid public key');
        return merchant;
    }
    async create(createCustomerDto, merchantUser, options) {
        const existingCustomer = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .selectFrom(this.model)
            .select(this.baseFields)
            .where('merchantReference', '=', merchantUser.merchantReference)
            .where((eb) => {
            const ors = [];
            if (createCustomerDto.phone) {
                ors.push(eb('phone', '=', createCustomerDto.phone));
            }
            if (createCustomerDto.email) {
                ors.push(eb('email', '=', createCustomerDto.email));
            }
            return eb.or(ors);
        })
            .executeTakeFirst();
        if (existingCustomer) {
            if (existingCustomer.isDeleted) {
                await this.dbManager
                    .dbOrTx(this.db, options?.trx)
                    .updateTable(this.model)
                    .set({
                    isDeleted: null,
                    updatedAt: new Date(),
                })
                    .where('reference', '=', existingCustomer.reference)
                    .execute();
            }
            return existingCustomer;
        }
        const data = {
            ...createCustomerDto,
            merchantReference: merchantUser.merchantReference,
            reference: (0, ulid_1.ulid)(),
        };
        const customer = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return customer;
    }
    async findAll(options) {
        let query = this.db.selectFrom(this.model).select(this.baseFields);
        query = query.where('isDeleted', 'is', null);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.merchantReference)
            query = query.where('merchantReference', '=', options.merchantReference);
        if (options.name)
            query = query.where('name', 'ilike', `%${options.name}%`);
        if (options.email)
            query = query.where('email', 'ilike', `%${options.email}%`);
        if (options.phone)
            query = query.where('phone', '=', options.phone);
        if (options.address)
            query = query.where('address', 'ilike', `%${options.address}%`);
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
        const customer = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .where('isDeleted', 'is', null)
            .executeTakeFirst();
        if (!customer)
            throw new common_1.NotFoundException(`customer with ${reference} reference not found`);
        return customer;
    }
    async update(reference, merchantReference, updateCustomerDto) {
        const conditions = {};
        if (updateCustomerDto.address) {
            conditions.address = updateCustomerDto.address;
        }
        if (updateCustomerDto.name) {
            conditions.name = updateCustomerDto.name;
        }
        if (updateCustomerDto.phone) {
            conditions.phone = updateCustomerDto.phone;
        }
        if (updateCustomerDto.email) {
            conditions.email = updateCustomerDto.email;
        }
        if (updateCustomerDto.consent !== undefined) {
            conditions.consent = updateCustomerDto.consent;
        }
        const result = await this.db
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`customer with ${reference} reference not found`);
        return result;
    }
    async remove(reference, merchantReference) {
        const result = await this.db
            .updateTable(this.model)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .set({ isDeleted: new Date(), updatedAt: new Date() })
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`customer with ${reference} reference not found`);
        return result;
    }
};
exports.CustomerService = CustomerService;
exports.CustomerService = CustomerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        dbOrTx_1.DbManager])
], CustomerService);
//# sourceMappingURL=customer.service.js.map