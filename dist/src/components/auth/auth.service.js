"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const merchants_service_1 = require("../merchants/merchants.service");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const argon2_1 = __importDefault(require("argon2"));
const cache_manager_1 = require("@nestjs/cache-manager");
const token_1 = require("../common/token");
const constants_1 = require("../../constants");
const mails_service_1 = require("../mails/mails.service");
const encryption_1 = require("../common/encryption");
const settings_service_1 = require("../settings/settings.service");
const wallet_service_1 = require("../wallet/wallet.service");
const database_1 = require("../../database/database");
const merchant_user_service_1 = require("../merchant-user/merchant-user.service");
let AuthService = class AuthService {
    cacheManager;
    merchantsService;
    merchantUserService;
    configService;
    jwtService;
    tokenService;
    mailsService;
    cryptoService;
    settingsService;
    walletService;
    db;
    constructor(cacheManager, merchantsService, merchantUserService, configService, jwtService, tokenService, mailsService, cryptoService, settingsService, walletService, db) {
        this.cacheManager = cacheManager;
        this.merchantsService = merchantsService;
        this.merchantUserService = merchantUserService;
        this.configService = configService;
        this.jwtService = jwtService;
        this.tokenService = tokenService;
        this.mailsService = mailsService;
        this.cryptoService = cryptoService;
        this.settingsService = settingsService;
        this.walletService = walletService;
        this.db = db;
    }
    async register(registrationData) {
        const { password, email, phone, prefix, lastName, firstName, referralCode, businessName, businessRegistrationNumber, businessType, termsAndConditions, registrationCertificate, tin, nin, } = registrationData;
        return await this.db.transaction().execute(async (trx) => {
            const merchant = await this.merchantsService.create({
                referralCode: referralCode ?? null,
                businessName,
                businessRegistrationNumber: businessRegistrationNumber,
                businessType: businessType,
                termsAndConditions: termsAndConditions,
                publicKey: await this.cryptoService.generatePublicKey('public'),
                privateKey: await this.cryptoService.generatePublicKey('private'),
                prefix,
                tin: tin ?? null,
                registrationCertificate: registrationCertificate ?? null,
            }, {
                trx,
            });
            const merchantUser = await this.merchantUserService.create({
                email,
                phone,
                lastName,
                firstName,
                password,
                nin,
                role: 'owner',
            }, merchant.reference, {
                trx,
            });
            return { merchant, merchantUser };
        });
    }
    async getCookieWithJwtAccessToken(merchantUser, isRefresh = false) {
        if (isRefresh) {
            const newMerchantUser = await this.merchantUserService.update(merchantUser.reference, merchantUser.merchantReference, {
                accessTokenVersion: ++merchantUser.accessTokenVersion,
            });
            merchantUser = newMerchantUser;
        }
        const token = this.jwtService.sign({
            reference: merchantUser.reference,
            merchantReference: merchantUser.merchantReference,
            type: 'access',
            version: merchantUser.accessTokenVersion,
        }, {
            secret: this.configService.get('JWT_ACCESS_TOKEN_SECRET'),
            expiresIn: `${constants_1.CONSTANTS.JWT_ACCESS_TOKEN_EXPIRATION_TIME}s`,
        });
        console.log(token);
        return token;
    }
    getCookieWithJwtRefreshToken(merchantUser, token) {
        if (!token) {
            token = this.jwtService.sign({
                reference: merchantUser.reference,
                merchantReference: merchantUser.merchantReference,
                type: 'refresh',
                version: merchantUser.refreshTokenVersion,
            }, {
                secret: this.configService.get('JWT_REFRESH_TOKEN_SECRET'),
                expiresIn: `${constants_1.CONSTANTS.JWT_REFRESH_TOKEN_EXPIRATION_TIME}s`,
            });
        }
        return token;
    }
    async getAuthenticatedUser(email, password) {
        const merchantUser = await this.merchantUserService.findOne(email);
        await this.verifyPassword(password, merchantUser.password);
        const { password: _password, ...safeMerchant } = merchantUser;
        return safeMerchant;
    }
    async verifyPassword(plainTextPassword, hashedPassword) {
        const isPasswordMatching = await argon2_1.default.verify(hashedPassword, plainTextPassword);
        if (!isPasswordMatching)
            throw new common_1.HttpException('Wrong credentials provided', common_1.HttpStatus.BAD_REQUEST);
        return isPasswordMatching;
    }
    clearCookieForLogOut() {
        return [
            'Authentication=; Secure; SameSite=None; HttpOnly; Path=/; Max-Age=0',
            'Refresh=; Secure; SameSite=None; HttpOnly; Path=/; Max-Age=0',
        ];
    }
    async verifyRegistration(verifyMerchantDto) {
        const { token, email } = verifyMerchantDto;
        const cachedToken = await this.cacheManager.get(email);
        console.log({ cachedToken });
        if (!cachedToken)
            throw new common_1.HttpException('Invalid or expired token', common_1.HttpStatus.BAD_REQUEST);
        if (cachedToken !== token)
            throw new common_1.HttpException('Invalid or expired  token', common_1.HttpStatus.BAD_REQUEST);
        const merchantUser = await this.merchantUserService.findOne(email);
        const merchantInfo = await this.db.transaction().execute(async (trx) => {
            const verifiedMerchantUser = await this.merchantUserService.update(merchantUser.reference, merchantUser.merchantReference, { status: 'verified' }, {
                trx,
            });
            let bonusBalance = 0;
            const referrals = merchantUser.merchant?.referralCode;
            if (referrals && referrals === this.configService.get('GLOBAL_REFERRAL_CODE')) {
                bonusBalance = this.configService.get('GLOBAL_REFERRAL_AMOUNT');
            }
            const wallet = await this.walletService.create({
                merchantReference: merchantUser.merchantReference,
                bonusBalance,
            }, {
                trx,
            });
            if (bonusBalance)
                await this.walletService.initiateFundWallet({
                    totalAmount: bonusBalance,
                    description: 'Bonus top up',
                    status: 'paid',
                }, wallet.reference, {
                    trx,
                }, wallet);
            await this.settingsService.create({
                merchantReference: merchantUser.merchantReference,
                merchantPrefix: merchantUser.merchant.prefix,
            }, {
                trx,
            });
            return verifiedMerchantUser;
        });
        await this.cacheManager.del(email);
        return merchantInfo;
    }
    async resendToken(resendCodeMerchantDto) {
        const { email } = resendCodeMerchantDto;
        const token = this.tokenService.generateToken();
        await this.cacheManager.set(email, token, constants_1.CONSTANTS.VERIFICATION_CODE_EXPIRATION_TIME);
        await this.mailsService.sendEmail({
            To: email,
            Subject: 'Token Request',
            HtmlBody: `Here is your verification code: <strong>${token}</strong>`,
        });
    }
    async sendReferralCode(resendCodeMerchantDto, merchantUser) {
        const { email } = resendCodeMerchantDto;
        await this.mailsService.sendEmail({
            To: email,
            Subject: 'Referral Invitation',
            HtmlBody: `You have been invited to hot funnels by ${merchantUser?.firstName} ${merchantUser?.lastName}
      use this referral code  <strong>${merchantUser?.merchant.prefix}</strong> to enjoy a great discount`,
        });
    }
    async forgotPasswordFlow(forgotPasswordDto) {
        const { token, email, password } = forgotPasswordDto;
        const cachedToken = await this.cacheManager.get(email);
        if (!cachedToken)
            throw new common_1.HttpException('Invalid or expired token', common_1.HttpStatus.BAD_REQUEST);
        if (cachedToken !== token)
            throw new common_1.HttpException('Invalid or expired  token', common_1.HttpStatus.BAD_REQUEST);
        const merchantUser = await this.merchantUserService.findOne(email);
        const hashedPassword = await argon2_1.default.hash(password);
        await this.merchantUserService.update(merchantUser.reference, merchantUser.merchantReference, {
            password: hashedPassword,
            refreshTokenVersion: ++merchantUser.refreshTokenVersion,
            accessTokenVersion: ++merchantUser.accessTokenVersion,
        });
        await this.cacheManager.del(email);
    }
    async changePasswordFlow(changePasswordDto) {
        const { email, newPassword, currentPassword } = changePasswordDto;
        const merchantUser = await this.merchantUserService.findOne(email);
        const isPasswordMatching = await this.verifyPassword(currentPassword, merchantUser.password);
        if (!isPasswordMatching)
            throw new common_1.HttpException('Invalid password', common_1.HttpStatus.BAD_REQUEST);
        const hashedPassword = await argon2_1.default.hash(newPassword);
        await this.merchantUserService.update(merchantUser.reference, merchantUser.merchantReference, {
            password: hashedPassword,
            refreshTokenVersion: ++merchantUser.refreshTokenVersion,
            accessTokenVersion: ++merchantUser.accessTokenVersion,
        });
    }
    async setCurrentRefreshToken(merchantUser) {
        await this.merchantUserService.update(merchantUser.reference, merchantUser.merchantReference, {
            refreshTokenVersion: ++merchantUser.refreshTokenVersion,
            accessTokenVersion: ++merchantUser.accessTokenVersion,
        });
    }
    async getMerchantIfRefreshTokenMatches(payload) {
        const merchantUser = await this.merchantUserService.findOne(payload.reference);
        if (merchantUser.refreshTokenVersion !== payload.version)
            throw new common_1.HttpException('Invalid token', common_1.HttpStatus.FORBIDDEN);
        merchantUser.refreshTokenVersion = 0;
        merchantUser.accessTokenVersion = 0;
        return merchantUser;
    }
    async modifyRefreshTokenVersion(merchantUser) {
        return await this.merchantUserService.update(merchantUser.reference, merchantUser.merchantReference, {
            refreshTokenVersion: ++merchantUser.refreshTokenVersion,
            accessTokenVersion: ++merchantUser.accessTokenVersion,
        });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, merchants_service_1.MerchantsService,
        merchant_user_service_1.MerchantUserService,
        config_1.ConfigService,
        jwt_1.JwtService,
        token_1.TokenService,
        mails_service_1.MailsService,
        encryption_1.CryptoService,
        settings_service_1.SettingsService,
        wallet_service_1.WalletService,
        database_1.KyselyDB])
], AuthService);
//# sourceMappingURL=auth.service.js.map