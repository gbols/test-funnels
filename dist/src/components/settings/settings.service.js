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
exports.SettingsService = void 0;
const common_1 = require("@nestjs/common");
const ulid_1 = require("ulid");
const database_1 = require("../../database/database");
const pagination_1 = require("../shared/pagination");
const dbOrTx_1 = require("../shared/dbOrTx");
let SettingsService = class SettingsService {
    db;
    paginationService;
    dbManager;
    baseFields = [
        'reference',
        'email',
        'location',
        'description',
        'slogan',
        'logo',
        'whatsapp',
        'instagram',
        'twitter',
        'notification',
        'emailSync',
        'accountNumber',
        'accountName',
        'bankListId',
        'biometricEnabled',
        'createdAt',
        'updatedAt',
        'merchantReference',
        'merchantPrefix',
        'customerAddress',
        'customerEmail',
        'customerName',
        'customerPhone',
        'merchantStatus',
        'merchantStatusEnabled',
        'primaryColor',
        'secondaryColor',
        'termsAndConditions',
    ];
    model = 'setting';
    constructor(db, paginationService, dbManager) {
        this.db = db;
        this.paginationService = paginationService;
        this.dbManager = dbManager;
    }
    async create(createSettingDto, options) {
        const data = {
            ...createSettingDto,
            reference: (0, ulid_1.ulid)(),
        };
        const setting = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .insertInto(this.model)
            .values(data)
            .returning(this.baseFields)
            .executeTakeFirstOrThrow();
        return setting;
    }
    async findAll(options) {
        let query = this.db.selectFrom(this.model).select(this.baseFields);
        if (options.reference)
            query = query.where('reference', '=', options.reference);
        if (options.merchantReference)
            query = query.where('merchantReference', '=', options.merchantReference);
        if (options.slogan)
            query = query.where('slogan', '=', options.slogan);
        if (options.description)
            query = query.where('description', '=', options.description);
        if (options.location)
            query = query.where('location', '=', options.location);
        if (options.email)
            query = query.where('email', '=', options.email);
        if (options.to)
            query = query.where('createdAt', '<=', options.to);
        if (options.from)
            query = query.where('createdAt', '>=', options.from);
        return await this.paginationService.paginate(query, {
            size: options?.size,
            page: options?.page,
        });
    }
    async findOne(reference) {
        const setting = await this.db
            .selectFrom(this.model)
            .select(this.baseFields)
            .where((eb) => eb.or([eb('reference', '=', reference), eb('merchantReference', '=', reference)]))
            .executeTakeFirst();
        if (!setting)
            throw new common_1.NotFoundException(`setting with ${reference} reference not found`);
        return setting;
    }
    async update(merchantReference, updateSettingDto, options) {
        const conditions = {};
        if (updateSettingDto.location) {
            conditions.location = updateSettingDto.location;
        }
        if (updateSettingDto.description) {
            conditions.description = updateSettingDto.description;
        }
        if (updateSettingDto.slogan) {
            conditions.slogan = updateSettingDto.slogan;
        }
        if (updateSettingDto.biometricEnabled !== undefined) {
            conditions.biometricEnabled = updateSettingDto.biometricEnabled;
        }
        if (updateSettingDto.email) {
            conditions.email = updateSettingDto.email;
        }
        if (updateSettingDto.logo) {
            conditions.logo = updateSettingDto.logo;
        }
        if (updateSettingDto.bankListId) {
            conditions.bankListId = updateSettingDto.bankListId;
        }
        if (updateSettingDto.accountNumber) {
            conditions.accountNumber = updateSettingDto.accountNumber;
        }
        if (updateSettingDto.accountName) {
            conditions.accountName = updateSettingDto.accountName;
        }
        if (updateSettingDto.instagram) {
            conditions.instagram = updateSettingDto.instagram;
        }
        if (updateSettingDto.twitter) {
            conditions.twitter = updateSettingDto.twitter;
        }
        if (updateSettingDto.whatsapp) {
            conditions.whatsapp = updateSettingDto.whatsapp;
        }
        if (updateSettingDto.notification) {
            conditions.notification = [...new Set([...(updateSettingDto.notification || []), 'in_app'])];
        }
        if (updateSettingDto.merchantStatusEnabled !== undefined) {
            conditions.merchantStatusEnabled = updateSettingDto.merchantStatusEnabled;
        }
        if (updateSettingDto.merchantStatus) {
            conditions.merchantStatus = [...new Set(updateSettingDto.merchantStatus)];
        }
        if (updateSettingDto.emailSync !== undefined) {
            conditions.emailSync = updateSettingDto.emailSync;
        }
        if (updateSettingDto.customerAddress !== undefined) {
            conditions.customerAddress = updateSettingDto.customerAddress;
        }
        if (updateSettingDto.customerEmail !== undefined) {
            conditions.customerEmail = updateSettingDto.customerEmail;
        }
        if (updateSettingDto.customerName !== undefined) {
            conditions.customerName = updateSettingDto.customerName;
        }
        if (updateSettingDto.customerPhone !== undefined) {
            conditions.customerPhone = updateSettingDto.customerPhone;
        }
        if (updateSettingDto.termsAndConditions) {
            conditions.termsAndConditions = updateSettingDto.termsAndConditions;
        }
        if (updateSettingDto.primaryColor) {
            conditions.primaryColor = updateSettingDto.primaryColor;
        }
        if (updateSettingDto.secondaryColor) {
            conditions.secondaryColor = updateSettingDto.secondaryColor;
        }
        const result = await this.dbManager
            .dbOrTx(this.db, options?.trx)
            .updateTable(this.model)
            .set({ ...conditions, updatedAt: new Date() })
            .where('merchantReference', '=', merchantReference)
            .returning(this.baseFields)
            .executeTakeFirst();
        if (!result)
            throw new common_1.NotFoundException(`setting with merchantReference ${merchantReference} not found`);
        return result;
    }
};
exports.SettingsService = SettingsService;
exports.SettingsService = SettingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_1.KyselyDB,
        pagination_1.PaginationService,
        dbOrTx_1.DbManager])
], SettingsService);
//# sourceMappingURL=settings.service.js.map