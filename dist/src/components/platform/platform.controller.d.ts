import { HttpStatus } from '@nestjs/common';
import { PlatformService } from './platform.service';
import { CreatePlatformDto, QueryablePlatform, UpdateablePlatformWithSetting } from './platform.dto';
export declare class PlatformController {
    private readonly platformService;
    constructor(platformService: PlatformService);
    create(merchantReference: string, createPlatformDto: CreatePlatformDto): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            setting: import("../../databaseTypes/db").JsonValue;
            name: string | null;
            isActive: boolean;
        };
    }>;
    findAll(query: QueryablePlatform, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            setting: import("../../databaseTypes/db").JsonValue;
            name: string | null;
            isActive: boolean;
        }>;
    }>;
    findOne(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            setting: import("../../databaseTypes/db").JsonValue;
            name: string | null;
            isActive: boolean;
        };
    }>;
    update(reference: string, merchantReference: string, updatePlatformDto: UpdateablePlatformWithSetting): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            setting: import("../../databaseTypes/db").JsonValue;
            name: string | null;
            isActive: boolean;
        };
    }>;
    remove(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            setting: import("../../databaseTypes/db").JsonValue;
            name: string | null;
            isActive: boolean;
        }[];
    }>;
}
