import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { Transaction } from '../../databaseTypes/db';
export type UpdateableTransaction = Updateable<Transaction>;
export type InsertableTransaction = Insertable<Transaction>;
export type SelectableTransaction = Selectable<Transaction>;
export type QueryableTransaction = Selectable<Transaction> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type CreateTransactionDto = Omit<InsertableTransaction, 'reference'>;
export type MetadataDTO = {
    notificationCount?: number;
    lastModified?: string;
};
export type UpdateableTransactionWithMetadata = Omit<UpdateableTransaction, 'metadata'> & {
    metadata?: any;
};
export declare const queryTransactionSchema: Joi.ObjectSchema<QueryableTransaction>;
export declare const updateTransactionSchema: Joi.ObjectSchema<{
    createdAt?: string | Date | undefined;
    description?: string | null | undefined;
    merchantReference?: string | undefined;
    reference?: string | undefined;
    updatedAt?: string | Date | undefined;
    metadata?: import("../../databaseTypes/db").JsonValue | undefined;
    status?: "pending" | "completed" | undefined;
    currency?: "NGN" | undefined;
    customerReference?: string | null | undefined;
    action?: "credit" | "debit" | undefined;
    amount?: string | number | undefined;
    invoiceNarration?: string | null | undefined;
    resolution?: "auto" | "linked" | "manual" | undefined;
}>;
export declare const createTransactionSchema: Joi.ObjectSchema<CreateTransactionDto>;
