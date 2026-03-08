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
var TaskEventListeners_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskEventListeners = void 0;
const common_1 = require("@nestjs/common");
const mails_service_1 = require("../mails/mails.service");
const tasks_events_1 = require("./tasks.events");
const event_emitter_1 = require("@nestjs/event-emitter");
let TaskEventListeners = TaskEventListeners_1 = class TaskEventListeners {
    mailsService;
    constructor(mailsService) {
        this.mailsService = mailsService;
    }
    logger = new common_1.Logger(TaskEventListeners_1.name);
    handleLinkTransaction(payload) {
        this.logger.log("'linked.transaction.created' event received");
        console.log({ payload });
    }
    handleReceiptForPartialInvoice(payload) {
        this.logger.log("'partial.invoice.receipt' event received");
        console.log({ payload });
    }
    handleEmailNotificationForWalletTopUp(payload) {
        this.logger.log("'wallet.topup' event received");
        console.log({ payload });
    }
};
exports.TaskEventListeners = TaskEventListeners;
__decorate([
    (0, event_emitter_1.OnEvent)('linked.transaction.created'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tasks_events_1.LinkTransactionEvent]),
    __metadata("design:returntype", void 0)
], TaskEventListeners.prototype, "handleLinkTransaction", null);
__decorate([
    (0, event_emitter_1.OnEvent)('partial.invoice.receipt'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tasks_events_1.SendPartialInvoiceReceipt]),
    __metadata("design:returntype", void 0)
], TaskEventListeners.prototype, "handleReceiptForPartialInvoice", null);
__decorate([
    (0, event_emitter_1.OnEvent)('wallet.topup'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tasks_events_1.SendPartialInvoiceReceipt]),
    __metadata("design:returntype", void 0)
], TaskEventListeners.prototype, "handleEmailNotificationForWalletTopUp", null);
exports.TaskEventListeners = TaskEventListeners = TaskEventListeners_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mails_service_1.MailsService])
], TaskEventListeners);
//# sourceMappingURL=tasks.listeners.js.map