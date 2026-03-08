import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { Merchant, MerchantUser } from '../../databaseTypes/db';
import { SelectableSetting } from '../settings/setting.dto';
export type UpdateableMerchant = Updateable<Merchant> & Updateable<MerchantUser>;
export type InsertableMerchant = Insertable<Merchant>;
export type SelectableMerchant = Selectable<Merchant>;
export type SelectableMerchantSetting = Selectable<Merchant> & {
    setting: SelectableSetting;
};
export type QueryableMerchant = Selectable<Merchant> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type CreateMerchantUserDto = Omit<InsertableMerchant, 'reference'>;
export type CreateMerchantDto = Omit<SelectableMerchant, 'reference' | 'refereeFunded' | 'updatedAt' | 'createdAt' | 'metadata' | 'tinVerificationStatus' | 'businessRegistrationNumberVerificationStatus'>;
export declare class VerifyMerchantDto {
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
export declare class ResendCodeMerchantDto {
    email: string;
}
export declare const updateMerchantSchema: Joi.ObjectSchema<UpdateableMerchant>;
export declare const createMerchantSchema: Joi.ObjectSchema<{
    reference: string;
    businessName: string;
    prefix: string;
    privateKey: string;
    publicKey: string;
} & {
    createdAt?: string | Date | undefined;
    termsAndConditions?: boolean | undefined;
    updatedAt?: string | Date | undefined;
    metadata?: import("../../databaseTypes/db").JsonValue | undefined;
    businessRegistrationNumber?: string | null | undefined;
    businessRegistrationNumberVerificationStatus?: boolean | undefined;
    businessType?: "basic" | "commerce" | "hospitality" | undefined;
    refereeFunded?: boolean | undefined;
    referralCode?: string | null | undefined;
    registrationCertificate?: string | null | undefined;
    tin?: string | null | undefined;
    tinVerificationStatus?: boolean | null | undefined;
} & {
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
export declare const queryMerchantSchema: Joi.ObjectSchema<QueryableMerchant>;
export declare const verifyMerchantSchema: Joi.ObjectSchema<VerifyMerchantDto>;
export declare const resendCodeMerchantSchema: Joi.ObjectSchema<ResendCodeMerchantDto>;
export declare const forgotPasswordSchema: Joi.ObjectSchema<ForgotPasswordDto>;
export declare const changePasswordSchema: Joi.ObjectSchema<ChangePasswordDto>;
