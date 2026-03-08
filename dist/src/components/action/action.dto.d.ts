import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { InvoiceAction } from '../../databaseTypes/db';
export type UpdateableAction = Updateable<InvoiceAction> & {
    to?: Date;
    from?: Date;
    page?: number;
    size?: number;
};
export type InsertableAction = Insertable<InvoiceAction>;
export type SelectableAction = Selectable<InvoiceAction>;
export type QueryableAction = Selectable<InvoiceAction> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type CreateActionDto = Omit<InsertableAction, 'reference' | 'merchantReference'>;
export type ActionState = {
    retries?: number;
    status?: 'pending' | 'success' | 'failed';
    response?: any;
};
type Integrations = 'webhook' | 'spreadsheet' | 'email' | 'sms' | 'whatsapp' | 'receipt';
export type ActionBlueprint = {
    [key in Integrations]?: ActionState;
};
export type UpdateableActionWithContent = Omit<UpdateableAction, 'content'> & {
    content?: ActionBlueprint | null;
    name?: Integrations;
};
export declare const queryActionSchema: Joi.ObjectSchema<QueryableAction>;
export declare const updateActionSchema: Joi.ObjectSchema<any>;
export {};
