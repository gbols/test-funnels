import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { Product } from '../../databaseTypes/db';
export type UpdateableProduct = Updateable<Product>;
export type InsertableProduct = Insertable<Product>;
export type SelectableProduct = Selectable<Product>;
export type QueryableProduct = Selectable<Product> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type CreateProductDto = Omit<InsertableProduct, 'reference'>;
export declare const updateProductSchema: Joi.ObjectSchema<{
    createdAt?: string | Date | undefined;
    description?: string | undefined;
    merchantReference?: string | undefined;
    reference?: string | undefined;
    updatedAt?: string | Date | undefined;
    name?: string | undefined;
    currency?: "NGN" | undefined;
    type?: "goods" | "services" | undefined;
    units?: number | null | undefined;
    categoryReference?: string | null | undefined;
    price?: string | number | undefined;
    images?: string[] | null | undefined;
}>;
export declare const createProductSchema: Joi.ObjectSchema<CreateProductDto>;
export declare const queryProductSchema: Joi.ObjectSchema<QueryableProduct>;
