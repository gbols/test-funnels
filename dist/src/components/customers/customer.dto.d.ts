import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { Customer } from '../../databaseTypes/db';
export type UpdateableCustomer = Updateable<Customer>;
export type InsertableCustomer = Insertable<Customer>;
export type SelectableCustomer = Selectable<Customer>;
export type QueryableCustomer = Selectable<Customer> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type CreateCustomerDto = Omit<InsertableCustomer, 'reference' | 'merchantReference'>;
export declare const updateCustomerSchema: Joi.ObjectSchema<{
    createdAt?: string | Date | undefined;
    email?: string | null | undefined;
    merchantReference?: string | undefined;
    reference?: string | undefined;
    updatedAt?: string | Date | undefined;
    phone?: string | null | undefined;
    name?: string | null | undefined;
    address?: string | null | undefined;
    consent?: boolean | undefined;
    isDeleted?: string | Date | null | undefined;
}>;
export declare const createCustomerSchema: Joi.ObjectSchema<CreateCustomerDto>;
export declare const queryCustomerSchema: Joi.ObjectSchema<QueryableCustomer>;
