import { Platform } from '../../databaseTypes/db';
import { KyselyDB } from '../../database/database';
import { CreatePlatformDto, SelectablePlatform, UpdateablePlatformWithSetting, UpdateablePlatform } from './platform.dto';
import { PaginationResult } from '../shared/pagination';
import { PaginationService } from '../shared/pagination';
export declare class PlatformService {
    private db;
    private readonly paginationService;
    baseFields: (keyof Platform)[];
    readonly model = "platform";
    private readonly logger;
    constructor(db: KyselyDB, paginationService: PaginationService);
    create(createPlatformDto: CreatePlatformDto, merchantReference: string): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        setting: import("../../databaseTypes/db").JsonValue;
        name: string | null;
        isActive: boolean;
    }>;
    findAll(options: UpdateablePlatform): Promise<PaginationResult<SelectablePlatform>>;
    findOne(reference: string, merchantReference: string): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        setting: import("../../databaseTypes/db").JsonValue;
        name: string | null;
        isActive: boolean;
    }>;
    update(reference: string, merchantReference: string, updatePlatformDto: UpdateablePlatformWithSetting): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        setting: import("../../databaseTypes/db").JsonValue;
        name: string | null;
        isActive: boolean;
    }>;
    remove(reference: string, merchantReference: string): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        setting: import("../../databaseTypes/db").JsonValue;
        name: string | null;
        isActive: boolean;
    }[]>;
}
