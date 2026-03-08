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
var ProductService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
const kysely_1 = require("kysely");
const dbOrTx_1 = require("../shared/dbOrTx");
const postgres_1 = require("kysely/helpers/postgres");
let ProductService = ProductService_1 = class ProductService {
    db;
    paginationService;
    dbManager;
    baseFields = [
        'reference',
        'name',
        'description',
        'images',
        'price',
        'units',
        'categoryReference',
        'type',
        'currency',
        'createdAt',
        'updatedAt',
    ];
    model = 'product';
    logger = new common_1.Logger(ProductService_1.name);
    constructor(db, paginationService, dbManager) {
        this.db = db;
        this.paginationService = paginationService;
        this.dbManager = dbManager;
    }
    async create(createProductDto, merchantUser) {
        if (merchantUser.merchant?.businessType !== 'commerce')
            throw new common_1.BadRequestException("you can't create product for this business type");
        const data = {
            ...createProductDto,
            merchantReference: merchantUser.merchantReference,
            reference: (0, ulid_1.ulid)(),
        };
        const product = await this.db
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return product;
    }
    async findAll(options) {
        let query = this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .select((eb) => [
            (0, postgres_1.jsonObjectFrom)(eb
                .selectFrom('category')
                .select(['category.name'])
                .whereRef('category.reference', '=', 'product.categoryReference')).as('category'),
        ]);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.type)
            query = query.where('type', '=', options.type);
        if (options.merchantReference)
            query = query.where('merchantReference', '=', options.merchantReference);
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
        if (options.categoryReference)
            query = query.where('categoryReference', '=', options.categoryReference);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOne(reference, merchantReference) {
        const product = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .executeTakeFirst();
        if (!product)
            throw new common_1.NotFoundException(`product with ${reference} reference not found`);
        return product;
    }
    async update(reference, merchantReference, updateProductDto) {
        const conditions = {};
        if (updateProductDto.description) {
            conditions.description = updateProductDto.description;
        }
        if (updateProductDto.name) {
            conditions.name = updateProductDto.name;
        }
        if (updateProductDto.price) {
            conditions.price = updateProductDto.price;
        }
        if (updateProductDto.units) {
            conditions.units = (0, kysely_1.sql) `units + ${Number(updateProductDto.units)}`;
        }
        const result = await this.db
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
    async manageUnits(ProductListDto, options) {
        try {
            const caseParts = ProductListDto.map((item) => `WHEN reference = '${item.productReference}' THEN units + ${item.quantity}`).join(' ');
            const caseSql = kysely_1.sql.raw(`CASE ${caseParts} ELSE units END`);
            const result = await this.dbManager
                .dbOrTx(this.db, options?.trx)
                .updateTable(this.model)
                .set({ units: caseSql })
                .where('reference', 'in', ProductListDto.map((item) => item.productReference))
                .execute();
            return result;
        }
        catch (error) {
            this.logger.error(error);
            throw new common_1.BadRequestException('one or more of the product is currently out of stock');
        }
    }
    async remove(reference, merchantReference) {
        const result = await this.db
            .deleteFrom(this.model)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .execute();
        if (!result)
            throw new common_1.NotFoundException(`product with ${reference} reference not found`);
        return result;
    }
};
exports.ProductService = ProductService;
exports.ProductService = ProductService = ProductService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        dbOrTx_1.DbManager])
], ProductService);
//# sourceMappingURL=product.service.js.map