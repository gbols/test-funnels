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
exports.BankListService = void 0;
const common_1 = require("@nestjs/common");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
let BankListService = class BankListService {
    db;
    paginationService;
    baseFields = [
        'id',
        'name',
        'email',
        'createdAt',
        'updatedAt',
        'logo',
        'inboundSupport',
        'outboundSupport',
    ];
    model = 'bankList';
    constructor(db, paginationService) {
        this.db = db;
        this.paginationService = paginationService;
    }
    async create(createBankListDto) {
        const data = {
            ...createBankListDto,
        };
        const bankList = this.db
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return bankList;
    }
    async findAll(options) {
        let query = this.db.selectFrom(this.model).select(this.baseFields);
        if (options.id)
            query = query.where('id', '=', options.id);
        if (options.name)
            query = query.where('name', 'ilike', `%${options.name}%`);
        if (options.email)
            query = query.where('email', '=', options.email);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        if (options.outboundSupport !== undefined)
            query = query.where('outboundSupport', '=', options.outboundSupport);
        if (options.inboundSupport !== undefined)
            query = query.where('inboundSupport', '=', options.inboundSupport);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOne(id) {
        const bankList = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where('id', '=', id)
            .executeTakeFirst();
        if (!bankList)
            throw new common_1.NotFoundException(`bankList with ${id} id not found`);
        return bankList;
    }
    async update(id, updateBankListDto) {
        const conditions = {};
        if (updateBankListDto.logo) {
            conditions.logo = updateBankListDto.logo;
        }
        if (updateBankListDto.name) {
            conditions.name = updateBankListDto.name;
        }
        if (updateBankListDto.email) {
            conditions.email = updateBankListDto.email;
        }
        if (updateBankListDto.outboundSupport !== undefined) {
            conditions.outboundSupport = updateBankListDto.outboundSupport;
        }
        if (updateBankListDto.inboundSupport !== undefined) {
            conditions.inboundSupport = updateBankListDto.inboundSupport;
        }
        const result = await this.db
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('id', '=', id)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`bankList with ${id} id not found`);
        return result;
    }
    async remove(id) {
        const result = await this.db
            .deleteFrom(this.model)
            .where('id', '=', id)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`bankList with ${id} id not found`);
        return result;
    }
};
exports.BankListService = BankListService;
exports.BankListService = BankListService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService])
], BankListService);
//# sourceMappingURL=bankList.service.js.map