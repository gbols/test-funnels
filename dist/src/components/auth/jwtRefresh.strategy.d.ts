import { Strategy, StrategyOptionsWithRequest } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
declare const JwtRefreshTokenStrategy_base: new (...args: [opt: StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtRefreshTokenStrategy extends JwtRefreshTokenStrategy_base {
    private readonly configService;
    private readonly authService;
    constructor(configService: ConfigService, authService: AuthService);
    validate(payload: {
        reference: string;
        type: string;
        version: number;
    }): Promise<{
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
        setting: {
            bankListId: import("kysely").ExtractColumnType<import("../../databaseTypes/db").DB, "merchantUser" | "setting", "bankListId">;
            emailSync: boolean;
            merchantStatus: string[];
            merchantStatusEnabled: boolean;
        };
        merchant: {
            businessType: "basic" | "commerce" | "hospitality";
            prefix: string;
            referralCode: import("kysely").ExtractColumnType<import("../../databaseTypes/db").DB, "merchant" | "merchantUser", "referralCode">;
        };
    }>;
}
export {};
