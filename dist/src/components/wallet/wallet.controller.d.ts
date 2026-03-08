import { HttpStatus } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { FundWalletDto } from './wallet.dto';
import { QueryableInvoice } from '../invoices/invoice.dto';
export declare class WalletController {
    private readonly walletService;
    constructor(walletService: WalletService);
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
    findFunding(reference: string, merchantReference: string): Promise<{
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
    findOne(merchantReference: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            balance: string;
            bonusBalance: string;
            currency: "NGN";
            lienBalance: string;
        };
    }>;
    initiateFundWallet(fundWalletDto: FundWalletDto, merchantReference: string): Promise<{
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
    updateFundWallet(fundWalletDto: FundWalletDto, reference: string, merchantReference: string): Promise<{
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
}
