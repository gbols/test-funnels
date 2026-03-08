import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { Platform } from '../../databaseTypes/db';
export type UpdateablePlatform = Updateable<Platform> & {
    to?: Date;
    from?: Date;
    page?: number;
    size?: number;
};
export type CreatePlatformDtoInsertablePlatform = Insertable<Platform>;
export type SelectablePlatform = Selectable<Platform>;
export type QueryablePlatform = Selectable<Platform> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type PlatformSetting = {
    phoneNumbers?: string[];
    emails?: string[];
    url?: string;
    authKey?: string;
    authValue?: string;
};
export type UpdateablePlatformWithSetting = Omit<UpdateablePlatform, 'setting'> & {
    setting?: PlatformSetting;
};
export type CreatePlatformDto = Omit<SelectablePlatform, 'reference'>;
export declare const createPlatformSchema: Joi.ObjectSchema<CreatePlatformDto>;
export declare const updatePlatformSchema: Joi.ObjectSchema<CreatePlatformDto>;
export declare const queryPlatformSchema: Joi.ObjectSchema<QueryablePlatform>;
