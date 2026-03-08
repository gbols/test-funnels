import { HttpStatus } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto, QueryableTransaction, UpdateableTransaction } from './transaction.dto';
export declare class TransactionsController {
    private readonly transactionsService;
    constructor(transactionsService: TransactionsService);
    findAll(merchantReference: string, query: QueryableTransaction): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "pending" | "completed";
            currency: "NGN";
            customerReference: string | null;
            action: "credit" | "debit";
            amount: string;
            invoiceNarration: string | null;
            resolution: "auto" | "linked" | "manual";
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
            status: "pending" | "completed";
            currency: "NGN";
            customerReference: string | null;
            action: "credit" | "debit";
            amount: string;
            invoiceNarration: string | null;
            resolution: "auto" | "linked" | "manual";
        };
    }>;
    updateOne(merchantReference: string, reference: string, updateTransactionDto: UpdateableTransaction): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "pending" | "completed";
            currency: "NGN";
            customerReference: string | null;
            action: "credit" | "debit";
            amount: string;
            invoiceNarration: string | null;
            resolution: "auto" | "linked" | "manual";
        };
    }>;
    create(merchantReference: string, createTransactionDto: CreateTransactionDto): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            description: string | null;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            status: "pending" | "completed";
            currency: "NGN";
            customerReference: string | null;
            action: "credit" | "debit";
            amount: string;
            invoiceNarration: string | null;
            resolution: "auto" | "linked" | "manual";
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
            status: "pending" | "completed";
            currency: "NGN";
            customerReference: string | null;
            action: "credit" | "debit";
            amount: string;
            invoiceNarration: string | null;
            resolution: "auto" | "linked" | "manual";
        };
    }>;
}
