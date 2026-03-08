import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { MerchantUserService } from '../merchant-user/merchant-user.service';
import { UpdateableMerchantUser } from '../merchant-user/merchant-user.dto';
declare const JwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtStrategy extends JwtStrategy_base {
    private readonly configService;
    private readonly merchantUserService;
    constructor(configService: ConfigService, merchantUserService: MerchantUserService);
    validate(payload: {
        reference: string;
        type: string;
        version: number;
    }): Promise<UpdateableMerchantUser>;
}
export {};
