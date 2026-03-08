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
var PlatformService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlatformService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
let PlatformService = PlatformService_1 = class PlatformService {
    db;
    paginationService;
    baseFields = [
        'reference',
        'name',
        'setting',
        'isActive',
        'createdAt',
        'updatedAt',
    ];
    model = 'platform';
    logger = new common_1.Logger(PlatformService_1.name);
    constructor(db, paginationService) {
        this.db = db;
        this.paginationService = paginationService;
    }
    async create(createPlatformDto, merchantReference) {
        const data = {
            name: createPlatformDto.name,
            merchantReference,
            setting: JSON.stringify(createPlatformDto.setting),
            reference: (0, ulid_1.ulid)(),
        };
        const platform = await this.db
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return platform;
    }
    async findAll(options) {
        let query = this.db.selectFrom(this.model).select(this.baseFields);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.merchantReference)
            query = query.where('merchantReference', '=', options.merchantReference);
        if (options.name)
            query = query.where('name', 'ilike', `%${options.name}%`);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        if (options.isActive !== undefined)
            query = query.where('isActive', '=', options.isActive);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOne(reference, merchantReference) {
        const platform = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .executeTakeFirst();
        if (!platform)
            throw new common_1.NotFoundException(`platform with ${reference} reference not found`);
        return platform;
    }
    async update(reference, merchantReference, updatePlatformDto) {
        const conditions = {};
        if (updatePlatformDto.setting) {
            const currentSetting = {};
            if (updatePlatformDto.setting.phoneNumbers) {
                currentSetting.phoneNumbers = [
                    ...new Set([...(updatePlatformDto.setting.phoneNumbers || [])]),
                ];
            }
            if (updatePlatformDto.setting.emails) {
                currentSetting.emails = [...new Set([...(updatePlatformDto.setting.emails || [])])];
            }
            if (updatePlatformDto.setting.url) {
                currentSetting.url = updatePlatformDto.setting.url;
            }
            if (updatePlatformDto.setting.authKey) {
                currentSetting.authKey = updatePlatformDto.setting.authKey;
            }
            if (updatePlatformDto.setting.authValue) {
                currentSetting.authValue = updatePlatformDto.setting.authValue;
            }
            conditions.setting = JSON.stringify(currentSetting);
        }
        if (updatePlatformDto.isActive !== undefined) {
            conditions.isActive = updatePlatformDto.isActive;
        }
        const result = await this.db
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('merchantReference', '=', merchantReference)
            .where('reference', '=', reference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.BadRequestException(`platform with ${reference} reference not found`);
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
            throw new common_1.NotFoundException(`platform with ${reference} reference not found`);
        return result;
    }
};
exports.PlatformService = PlatformService;
exports.PlatformService = PlatformService = PlatformService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService])
], PlatformService);
//# sourceMappingURL=platform.service.js.map