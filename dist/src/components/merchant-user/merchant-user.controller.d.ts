import { HttpStatus } from '@nestjs/common';
import { MerchantUserService } from './merchant-user.service';
import { CreateMerchantUserDto, QueryableMerchantUser, UpdateableMerchantUser } from './merchant-user.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
export declare class MerchantUserController {
    private readonly merchantUserService;
    private readonly eventEmitter;
    constructor(merchantUserService: MerchantUserService, eventEmitter: EventEmitter2);
    create(createMerchantUserDto: CreateMerchantUserDto, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            accessTokenVersion: number;
            firstName: string;
            lastName: string;
            metadata: import("../../databaseTypes/db").JsonValue;
            nin: string;
            ninVerificationStatus: boolean;
            phone: string;
            refreshTokenVersion: number;
            role: string;
            status: "pending" | "suspended" | "verified";
        };
    }>;
    findAll(merchantReference: string, query: QueryableMerchantUser): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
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
        }>;
    }>;
    findOne(reference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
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
        };
    }>;
    update(reference: string, merchantReference: string, updateMerchantUserDto: UpdateableMerchantUser): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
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
        };
    }>;
    remove(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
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
        };
    }>;
}
