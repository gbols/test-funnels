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
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
const dbOrTx_1 = require("../shared/dbOrTx");
let CategoriesService = class CategoriesService {
    db;
    paginationService;
    dbManager;
    baseFields = ['reference', 'name', 'createdAt', 'updatedAt'];
    model = 'category';
    constructor(db, paginationService, dbManager) {
        this.db = db;
        this.paginationService = paginationService;
        this.dbManager = dbManager;
    }
    async create(createCategoryDto, options) {
        const data = {
            ...createCategoryDto,
            reference: (0, ulid_1.ulid)(),
        };
        const category = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!category)
            throw new common_1.BadRequestException(`category with ${data.reference} reference not found`);
        return category;
    }
    async findAll(options) {
        let query = this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .$if(options.withProductCount, (qb) => qb.select((eb) => eb
            .selectFrom('product')
            .select(eb.fn.countAll().as('productCount'))
            .whereRef('product.categoryReference', '=', 'category.reference')
            .as('productCount')));
        if (options.reference) {
            query = query.where('category.reference', '=', options.reference);
        }
        if (options.reference)
            query = query.where('reference', '=', options.reference);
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
    async findOne(reference, merchantReference) {
        const category = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .executeTakeFirst();
        if (!category)
            throw new common_1.NotFoundException(`category with ${reference} reference not found`);
        return category;
    }
    async update(reference, merchantReference, updateCategoryDto) {
        const conditions = {};
        if (updateCategoryDto.name) {
            conditions.name = updateCategoryDto.name;
        }
        const result = await this.db
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`category with ${reference} reference not found`);
        return result;
    }
    async remove(reference, merchantReference) {
        const result = await this.db
            .deleteFrom(this.model)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`category with ${reference} reference not found`);
        return result;
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        dbOrTx_1.DbManager])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map