import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { Invoice } from '../../databaseTypes/db';
export type UpdateableInvoice = Updateable<Invoice> & {
    to?: Date;
    from?: Date;
    page?: number;
    size?: number;
};
export type InsertableInvoice = Insertable<Invoice>;
export type SelectableInvoice = Selectable<Invoice>;
export type QueryableInvoice = Selectable<Invoice> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type OptionalSelectableInvoice = {
    walletReference?: string;
    withCustomer?: boolean;
    withTransaction?: boolean;
    withMerchant?: boolean;
    merchantReference?: string;
};
export type CreateInvoiceDto = Omit<InsertableInvoice, 'reference' | 'merchantReference' | 'narration'>;
export type PublicUpdateableInvoice = {
    customer: {
        name: string;
        email: string;
        phone: string;
        address: string;
    };
};
export type Item = {
    image: string;
    productReference: string;
    units: number;
    categoryReference: string;
    name: string;
    quantity: number;
    price: number;
};
export declare const updateInvoiceSchema: Joi.ObjectSchema<UpdateableInvoice>;
export declare const publicUpdateInvoiceSchema: Joi.ObjectSchema<PublicUpdateableInvoice>;
export declare const createInvoiceSchema: Joi.ObjectSchema<CreateInvoiceDto>;
export declare const queryInvoiceSchema: Joi.ObjectSchema<QueryableInvoice>;
