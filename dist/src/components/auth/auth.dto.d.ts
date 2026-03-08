import Joi from 'joi';
export declare const loginSchema: Joi.ObjectSchema<any>;
export declare class loginDto {
    email: string;
    password: string;
}
