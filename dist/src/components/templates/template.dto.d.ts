import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { Template } from '../../databaseTypes/db';
export type UpdateableTemplate = Updateable<Template>;
export type InsertableTemplate = Insertable<Template>;
export type SelectableTemplate = Selectable<Template>;
export type QueryableTemplate = Updateable<Template> & {
    to?: Date;
    from?: Date;
    page?: number;
    size?: number;
    nextSendAtFrom?: Date;
    nextSendAtTo?: Date;
};
export type CreateTemplateDto = Omit<InsertableTemplate, 'reference' | 'merchantReference' | 'createdAt' | 'updatedAt'> & {
    name?: string;
};
export type PublicUpdateableTemplate = {
    name: string;
    email: string;
    phone: string;
    address: string;
};
export declare const createTemplateSchema: Joi.ObjectSchema<CreateTemplateDto>;
export declare const updateTemplateSchema: Joi.ObjectSchema<{
    createdAt?: string | Date | undefined;
    description?: string | null | undefined;
    merchantReference?: string | undefined;
    reference?: string | undefined;
    updatedAt?: string | Date | undefined;
    metadata?: import("../../databaseTypes/db").JsonValue | undefined;
    status?: "active" | "inactive" | undefined;
    currency?: "NGN" | undefined;
    customerReference?: string | null | undefined;
    items?: import("../../databaseTypes/db").JsonValue | undefined;
    type?: "multiple" | "recurring" | undefined;
    interval?: import("../../databaseTypes/db").TemplateInterval | null | undefined;
    nextSendAt?: string | Date | null | undefined;
    unit?: number | null | undefined;
}>;
export declare const queryTemplateSchema: Joi.ObjectSchema<QueryableTemplate>;
export declare const publicUpdateTemplateSchema: Joi.ObjectSchema<PublicUpdateableTemplate>;
