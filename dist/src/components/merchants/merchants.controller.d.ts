import { HttpStatus } from '@nestjs/common';
import { MerchantsService } from './merchants.service';
import { CreateMerchantDto, QueryableMerchant, UpdateableMerchant } from './merchant.dto';
export declare class MerchantsController {
    private readonly merchantsService;
    constructor(merchantsService: MerchantsService);
    create(createMerchantDto: CreateMerchantDto): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            reference: string;
            termsAndConditions: boolean;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            businessName: string;
            businessRegistrationNumber: string | null;
            businessRegistrationNumberVerificationStatus: boolean;
            businessType: "basic" | "commerce" | "hospitality";
            prefix: string;
            privateKey: string;
            publicKey: string;
            refereeFunded: boolean;
            referralCode: string | null;
            registrationCertificate: string | null;
            tin: string | null;
            tinVerificationStatus: boolean | null;
        };
    }>;
    findAll(query: QueryableMerchant): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            reference: string;
            termsAndConditions: boolean;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            businessName: string;
            businessRegistrationNumber: string | null;
            businessRegistrationNumberVerificationStatus: boolean;
            businessType: "basic" | "commerce" | "hospitality";
            prefix: string;
            privateKey: string;
            publicKey: string;
            refereeFunded: boolean;
            referralCode: string | null;
            registrationCertificate: string | null;
            tin: string | null;
            tinVerificationStatus: boolean | null;
        }>;
    }>;
    findOne(reference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("./merchant.dto").SelectableMerchantSetting;
    }>;
    update(reference: string, updateMerchantDto: UpdateableMerchant): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            reference: string;
            termsAndConditions: boolean;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            businessName: string;
            businessRegistrationNumber: string | null;
            businessRegistrationNumberVerificationStatus: boolean;
            businessType: "basic" | "commerce" | "hospitality";
            prefix: string;
            privateKey: string;
            publicKey: string;
            refereeFunded: boolean;
            referralCode: string | null;
            registrationCertificate: string | null;
            tin: string | null;
            tinVerificationStatus: boolean | null;
        };
    }>;
    remove(reference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            reference: string;
            termsAndConditions: boolean;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            businessName: string;
            businessRegistrationNumber: string | null;
            businessRegistrationNumberVerificationStatus: boolean;
            businessType: "basic" | "commerce" | "hospitality";
            prefix: string;
            privateKey: string;
            publicKey: string;
            refereeFunded: boolean;
            referralCode: string | null;
            registrationCertificate: string | null;
            tin: string | null;
            tinVerificationStatus: boolean | null;
        };
    }>;
}
