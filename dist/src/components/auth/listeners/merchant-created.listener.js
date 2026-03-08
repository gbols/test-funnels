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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MerchantCreatedListener = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const merchant_created_event_1 = require("../events/merchant-created.event");
const cache_manager_1 = require("@nestjs/cache-manager");
const token_1 = require("../../common/token");
const constants_1 = require("../../../constants");
const mails_service_1 = require("../../mails/mails.service");
let MerchantCreatedListener = class MerchantCreatedListener {
    cacheManager;
    mailsService;
    tokenService;
    constructor(cacheManager, mailsService, tokenService) {
        this.cacheManager = cacheManager;
        this.mailsService = mailsService;
        this.tokenService = tokenService;
    }
    async handleMerchantCreatedEvent(event) {
        const token = this.tokenService.generateToken();
        const { payload: { email }, } = event;
        const reply = await this.cacheManager.set(email, token, constants_1.CONSTANTS.VERIFICATION_CODE_EXPIRATION_TIME);
        console.log({ reply });
        await this.mailsService.sendEmail({
            To: email,
            Subject: 'Verify your account',
            HtmlBody: `Here is your verification code: <strong>${token}</strong>`,
        });
    }
    async handleMerchantUserCreatedEvent(event) {
        const { payload: { email, password }, } = event;
        await this.mailsService.sendEmail({
            To: email,
            Subject: 'Verify your account',
            HtmlBody: `Here is your temporary password: <strong>${password}</strong>`,
        });
    }
};
exports.MerchantCreatedListener = MerchantCreatedListener;
__decorate([
    (0, event_emitter_1.OnEvent)('merchant.created'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [merchant_created_event_1.MerchantCreatedEvent]),
    __metadata("design:returntype", Promise)
], MerchantCreatedListener.prototype, "handleMerchantCreatedEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)('merchant-user.created'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [merchant_created_event_1.MerchantCreatedEvent]),
    __metadata("design:returntype", Promise)
], MerchantCreatedListener.prototype, "handleMerchantUserCreatedEvent", null);
exports.MerchantCreatedListener = MerchantCreatedListener = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, mails_service_1.MailsService,
        token_1.TokenService])
], MerchantCreatedListener);
//# sourceMappingURL=merchant-created.listener.js.map