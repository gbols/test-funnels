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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MerchantUserCreatedListener = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const merchant_created_event_1 = require("../../auth/events/merchant-created.event");
const mails_service_1 = require("../../mails/mails.service");
let MerchantUserCreatedListener = class MerchantUserCreatedListener {
    mailsService;
    constructor(mailsService) {
        this.mailsService = mailsService;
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
exports.MerchantUserCreatedListener = MerchantUserCreatedListener;
__decorate([
    (0, event_emitter_1.OnEvent)('merchant-user.created'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [merchant_created_event_1.MerchantCreatedEvent]),
    __metadata("design:returntype", Promise)
], MerchantUserCreatedListener.prototype, "handleMerchantUserCreatedEvent", null);
exports.MerchantUserCreatedListener = MerchantUserCreatedListener = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mails_service_1.MailsService])
], MerchantUserCreatedListener);
//# sourceMappingURL=merchant-user.created.listener.js.map