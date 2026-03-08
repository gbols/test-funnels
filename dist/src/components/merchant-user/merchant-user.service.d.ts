import { MerchantUser } from '../../databaseTypes/db';
import { KyselyDB } from '../../database/database';
import { CreateMerchantUserDto, SelectableMerchantUser, UpdateableMerchantUser, QueryableMerchantUser } from './merchant-user.dto';
import { PaginationResult } from '../shared/pagination';
import { PaginationService } from '../shared/pagination';
import { Options } from 'src/types/options.types';
import { DbManager } from '../shared/dbOrTx';
import { TokenService } from '../common/token';
export declare class MerchantUserService {
    private readonly db;
    private readonly paginationService;
    private readonly dbManager;
    private readonly tokenService;
    baseFields: (keyof MerchantUser)[];
    readonly model = "merchantUser";
    constructor(db: KyselyDB, paginationService: PaginationService, dbManager: DbManager, tokenService: TokenService);
    create(createMerchantUserDto: CreateMerchantUserDto, merchantReference: string, options?: Options): Promise<SelectableMerchantUser>;
    findAll(options: QueryableMerchantUser): Promise<PaginationResult<SelectableMerchantUser>>;
    findOne(reference: string, role?: string): Promise<{
        createdAt: Date;
        email: string;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        accessTokenVersion: number;
        firstName: string;
        lastName: string;
        metadata: import("../../databaseTypes/db").JsonValue;
        nin: string;
        ninVerificationStatus: boolean;
        password: string;
        phone: string;
        refreshTokenVersion: number;
        role: string;
        status: "pending" | "suspended" | "verified";
        setting: {
            bankListId: import("kysely").ExtractColumnType<import("../../databaseTypes/db").DB, "merchantUser" | "setting", "bankListId">;
            emailSync: boolean;
            merchantStatus: string[];
            merchantStatusEnabled: boolean;
        };
        merchant: {
            businessType: "basic" | "commerce" | "hospitality";
            prefix: string;
            referralCode: import("kysely").ExtractColumnType<import("../../databaseTypes/db").DB, "merchant" | "merchantUser", "referralCode">;
        };
    }>;
    update(reference: string, merchantReference: string, updateMerchantUserDto: UpdateableMerchantUser, options?: Options): Promise<SelectableMerchantUser>;
    remove(reference: string, merchantReference: string): Promise<SelectableMerchantUser>;
}
