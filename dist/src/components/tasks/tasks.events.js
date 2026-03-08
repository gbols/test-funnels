"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendPartialInvoiceReceipt = exports.LinkTransactionEvent = void 0;
class LinkTransactionEvent {
    payload;
    constructor(payload) {
        this.payload = payload;
    }
}
exports.LinkTransactionEvent = LinkTransactionEvent;
class SendPartialInvoiceReceipt {
    payload;
    constructor(payload) {
        this.payload = payload;
    }
}
exports.SendPartialInvoiceReceipt = SendPartialInvoiceReceipt;
//# sourceMappingURL=tasks.events.js.map