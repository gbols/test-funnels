import { HttpStatus } from '@nestjs/common';
import { ActionService } from './action.service';
import { QueryableAction, UpdateableActionWithContent } from './action.dto';
export declare class ActionController {
    private readonly actionService;
    constructor(actionService: ActionService);
    findAll(query: QueryableAction): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            status: "pending" | "completed";
            invoiceNarration: string;
            content: import("../../databaseTypes/db").JsonValue;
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
            status: "pending" | "completed";
            invoiceNarration: string;
            content: import("../../databaseTypes/db").JsonValue;
        };
    }>;
    update(reference: string, merchantReference: string, updateActionDto: UpdateableActionWithContent): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        status: "pending" | "completed";
        invoiceNarration: string;
        content: import("../../databaseTypes/db").JsonValue;
    }>;
}
