export declare class CreateMerchantUserUserDto {
}
import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { MerchantUser, BusinessType } from '../../databaseTypes/db';
export type UpdateableMerchantUser = Updateable<MerchantUser>;
export type InsertableMerchantUser = Insertable<MerchantUser>;
export type SelectableMerchantUser = Selectable<MerchantUser>;
export type SelectableMerchantUserSetting = Selectable<MerchantUser> & {
    merchant: {
        prefix: string;
        referralCode: string | null;
        businessType: BusinessType;
    };
    setting: {
        emailSync: boolean;
        bankListId: number | null;
        merchantStatusEnabled: boolean;
        merchantStatus: string[];
    };
};
export type QueryableMerchantUser = Selectable<MerchantUser> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type CreateMerchantUserDto = Omit<InsertableMerchantUser, 'reference' | 'merchantReference'>;
export declare class VerifyMerchantUserDto {
    token: string;
    email: string;
}
export declare class ForgotPasswordDto {
    token: string;
    email: string;
    password: string;
}
export declare class ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
    email: string;
}
export declare class ResendCodeMerchantUserDto {
    email: string;
}
export type Role = 'admin' | 'supervisor' | 'worker';
export declare const roles: Role[];
export declare const updateMerchantUserSchema: Joi.ObjectSchema<{
    createdAt?: string | Date | undefined;
    email?: string | undefined;
    merchantReference?: string | undefined;
    reference?: string | undefined;
    updatedAt?: string | Date | undefined;
    accessTokenVersion?: number | undefined;
    firstName?: string | undefined;
    lastName?: string | undefined;
    metadata?: import("../../databaseTypes/db").JsonValue | undefined;
    nin?: string | undefined;
    ninVerificationStatus?: boolean | undefined;
    password?: string | undefined;
    phone?: string | undefined;
    refreshTokenVersion?: number | undefined;
    role?: string | undefined;
    status?: "pending" | "suspended" | "verified" | undefined;
}>;
export declare const createMerchantUserSchema: Joi.ObjectSchema<{
    email: string;
    merchantReference: string;
    reference: string;
    firstName: string;
    lastName: string;
    nin: string;
    password: string;
    phone: string;
} & {
    createdAt?: string | Date | undefined;
    updatedAt?: string | Date | undefined;
    accessTokenVersion?: number | undefined;
    metadata?: import("../../databaseTypes/db").JsonValue | undefined;
    ninVerificationStatus?: boolean | undefined;
    refreshTokenVersion?: number | undefined;
    role?: string | undefined;
    status?: "pending" | "suspended" | "verified" | undefined;
}>;
export declare const queryMerchantUserSchema: Joi.ObjectSchema<QueryableMerchantUser>;
export declare const verifyMerchantUserSchema: Joi.ObjectSchema<VerifyMerchantUserDto>;
export declare const resendCodeMerchantUserSchema: Joi.ObjectSchema<ResendCodeMerchantUserDto>;
export declare const forgotPasswordSchema: Joi.ObjectSchema<ForgotPasswordDto>;
export declare const changePasswordSchema: Joi.ObjectSchema<ChangePasswordDto>;
