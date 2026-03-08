import Joi from 'joi';
export declare const AppConfig: {
    readonly DATABASE_URL: Joi.StringSchema<string>;
    readonly NODE_ENV: Joi.StringSchema<string>;
    readonly PORT: Joi.NumberSchema<number>;
    readonly BASE_URL: Joi.StringSchema<string>;
    readonly GLOBAL_REFERRAL_AMOUNT: Joi.NumberSchema<number>;
    readonly GLOBAL_REFERRAL_CODE: Joi.StringSchema<string>;
    readonly JWT_ACCESS_TOKEN_SECRET: Joi.StringSchema<string>;
    readonly JWT_REFRESH_TOKEN_SECRET: Joi.StringSchema<string>;
};
