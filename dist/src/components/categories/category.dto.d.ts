import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { Category } from '../../databaseTypes/db';
export type UpdateableCategory = Updateable<Category>;
export type InsertableCategory = Insertable<Category>;
export type SelectableCategory = Selectable<Category>;
export type QueryableCategory = Selectable<Category> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
    withProductCount?: boolean;
};
export type CreateCategoryDto = Omit<InsertableCategory, 'reference'>;
export declare const createCategorySchema: Joi.ObjectSchema<CreateCategoryDto>;
export declare const queryCategorySchema: Joi.ObjectSchema<QueryableCategory>;
