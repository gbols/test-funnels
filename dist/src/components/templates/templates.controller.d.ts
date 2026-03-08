import { HttpStatus } from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { TemplateService } from './templates.service';
import { CreateTemplateDto, PublicUpdateableTemplate, QueryableTemplate } from './template.dto';
import { UpdateableTemplate } from './template.dto';
import { SelectableMerchantUserSetting } from '../merchant-user/merchant-user.dto';
export declare class TemplatesController {
    private readonly templatesService;
    constructor(templatesService: TemplateService);
    create(createTemplateDto: CreateTemplateDto, merchantUser: SelectableMerchantUserSetting): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "active" | "inactive";
            currency: "NGN";
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            type: "multiple" | "recurring";
            interval: import("../../databaseTypes/db").TemplateInterval | null;
            nextSendAt: Date | null;
            unit: number | null;
        };
    }>;
    findAll(query: QueryableTemplate, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "active" | "inactive";
            currency: "NGN";
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            type: "multiple" | "recurring";
            interval: import("../../databaseTypes/db").TemplateInterval | null;
            nextSendAt: Date | null;
            unit: number | null;
        }>;
    }>;
    findOne(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "active" | "inactive";
            currency: "NGN";
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            type: "multiple" | "recurring";
            interval: import("../../databaseTypes/db").TemplateInterval | null;
            nextSendAt: Date | null;
            unit: number | null;
        };
    }>;
    findOnePublic(reference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "active" | "inactive";
            currency: "NGN";
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            type: "multiple" | "recurring";
            interval: import("../../databaseTypes/db").TemplateInterval | null;
            nextSendAt: Date | null;
            unit: number | null;
            provider: {
                publicKey: string;
            } | null;
            profile: {
                accountName: string | null;
                accountNumber: string | null;
                customerAddress: boolean;
                customerEmail: boolean;
                customerName: boolean;
                customerPhone: boolean;
                instagram: string | null;
                primaryColor: string | null;
                secondaryColor: string | null;
                termsAndConditions: string | null;
                twitter: string | null;
                whatsapp: string | null;
            } | null;
        };
    }>;
    publicUpdate(reference: string, updateTemplateDto: PublicUpdateableTemplate, request: FastifyRequest): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: string;
    }>;
    update(reference: string, merchantReference: string, updateTemplateDto: UpdateableTemplate): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "active" | "inactive";
            currency: "NGN";
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            type: "multiple" | "recurring";
            interval: import("../../databaseTypes/db").TemplateInterval | null;
            nextSendAt: Date | null;
            unit: number | null;
        };
    }>;
    remove(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "active" | "inactive";
            currency: "NGN";
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            type: "multiple" | "recurring";
            interval: import("../../databaseTypes/db").TemplateInterval | null;
            nextSendAt: Date | null;
            unit: number | null;
        }[];
    }>;
}
