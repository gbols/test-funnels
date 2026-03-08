import { HttpStatus } from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { CreateInvoiceDto, OptionalSelectableInvoice, QueryableInvoice, UpdateableInvoice } from './invoice.dto';
import { SelectableMerchantUserSetting } from '../merchant-user/merchant-user.dto';
export declare class InvoiceController {
    private readonly invoiceService;
    constructor(invoiceService: InvoiceService);
    create(createInvoiceDto: CreateInvoiceDto, merchantUser: SelectableMerchantUserSetting): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            merchantStatus: string | null;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "pending" | "paid" | "partially_paid";
            name: string | null;
            currency: "NGN";
            totalAmount: string;
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            narration: string;
            paidAmount: string;
            type: "funding" | "single";
            walletReference: string | null;
        };
    }>;
    findAll(query: QueryableInvoice, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            merchantStatus: string | null;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "pending" | "paid" | "partially_paid";
            name: string | null;
            currency: "NGN";
            totalAmount: string;
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            narration: string;
            paidAmount: string;
            type: "funding" | "single";
            walletReference: string | null;
        }>;
    }>;
    findOne(reference: string, query: OptionalSelectableInvoice, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            merchantStatus: string | null;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "pending" | "paid" | "partially_paid";
            name: string | null;
            currency: "NGN";
            totalAmount: string;
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            narration: string;
            paidAmount: string;
            type: "funding" | "single";
            walletReference: string | null;
            client?: {
                name: string | null;
                email: string | null;
                phone: string | null;
                address: string | null;
            } | null | undefined;
            provider?: {
                publicKey: string;
            } | null | undefined;
            payments?: {
                currency: "NGN";
                createdAt: string;
                description: string | null;
                updatedAt: string;
                action: "credit" | "debit";
                amount: string;
            }[] | undefined;
        };
    }>;
    findOnePublic(reference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            merchantStatus: string | null;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "pending" | "paid" | "partially_paid";
            name: string | null;
            currency: "NGN";
            totalAmount: string;
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            narration: string;
            paidAmount: string;
            type: "funding" | "single";
            walletReference: string | null;
            client: {
                name: string | null;
                email: string | null;
                phone: string | null;
                address: string | null;
            } | null;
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
            payments: {
                currency: "NGN";
                createdAt: string;
                description: string | null;
                updatedAt: string;
                action: "credit" | "debit";
                amount: string;
            }[];
        };
    }>;
    update(reference: string, merchantUser: SelectableMerchantUserSetting, updateInvoiceDto: UpdateableInvoice): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            merchantStatus: string | null;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "pending" | "paid" | "partially_paid";
            name: string | null;
            currency: "NGN";
            totalAmount: string;
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            narration: string;
            paidAmount: string;
            type: "funding" | "single";
            walletReference: string | null;
        };
    }>;
    delete(reference: string, merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            merchantStatus: string | null;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "pending" | "paid" | "partially_paid";
            name: string | null;
            currency: "NGN";
            totalAmount: string;
            customerReference: string | null;
            items: import("../../databaseTypes/db").JsonValue;
            narration: string;
            paidAmount: string;
            type: "funding" | "single";
            walletReference: string | null;
        }[];
    }>;
}
