import { HttpStatus } from '@nestjs/common';
import { FastifyRequest, FastifyReply } from 'fastify';
import { AuthService } from './auth.service';
import { VerifyMerchantDto, ResendCodeMerchantDto, ForgotPasswordDto, ChangePasswordDto, InsertableMerchant } from '../merchants/merchant.dto';
import { loginDto } from './auth.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InsertableMerchantUser, SelectableMerchantUserSetting } from '../merchant-user/merchant-user.dto';
export declare class AuthController {
    private readonly authService;
    private readonly eventEmitter;
    constructor(authService: AuthService, eventEmitter: EventEmitter2);
    create(createMerchantDto: InsertableMerchant & InsertableMerchantUser): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            reference: string;
            termsAndConditions: boolean;
            updatedAt: Date;
            metadata: import("../../databaseTypes/db").JsonValue;
            businessName: string;
            businessRegistrationNumber: string | null;
            businessRegistrationNumberVerificationStatus: boolean;
            businessType: "basic" | "commerce" | "hospitality";
            prefix: string;
            privateKey: string;
            publicKey: string;
            refereeFunded: boolean;
            referralCode: string | null;
            registrationCertificate: string | null;
            tin: string | null;
            tinVerificationStatus: boolean | null;
        };
    }>;
    resendCode(resendCodeMerchantDto: ResendCodeMerchantDto): Promise<{
        statusCode: HttpStatus;
        message: string;
    }>;
    sendReferralCode(resendCodeMerchantDto: ResendCodeMerchantDto, merchant: SelectableMerchantUserSetting, reply: FastifyReply): Promise<never>;
    verify(verifyMerchantDto: VerifyMerchantDto): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            createdAt: Date;
            email: string;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            accessTokenVersion: number;
            firstName: string;
            lastName: string;
            metadata: import("../../databaseTypes/db").JsonValue;
            nin: string;
            ninVerificationStatus: boolean;
            password: string;
            phone: string;
            refreshTokenVersion: number;
            role: string;
            status: "pending" | "suspended" | "verified";
        };
    }>;
    forgotPassword(forgotPasswordDto: ForgotPasswordDto, reply: FastifyReply): Promise<never>;
    updatePassword(changePasswordDto: ChangePasswordDto, reply: FastifyReply): Promise<never>;
    logIn(_loginInfo: loginDto, request: FastifyRequest, reply: FastifyReply): Promise<never>;
    logOut(request: FastifyRequest, reply: FastifyReply): Promise<never>;
    refresh(request: FastifyRequest, reply: FastifyReply): Promise<never>;
    authenticate(request: FastifyRequest): {
        statusCode: HttpStatus;
        message: string;
        data: any;
    };
}
