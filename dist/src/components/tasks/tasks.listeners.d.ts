import { MailsService } from '../mails/mails.service';
import { LinkTransactionEvent, SendPartialInvoiceReceipt } from './tasks.events';
export declare class TaskEventListeners {
    private readonly mailsService;
    constructor(mailsService: MailsService);
    private readonly logger;
    handleLinkTransaction(payload: LinkTransactionEvent): void;
    handleReceiptForPartialInvoice(payload: SendPartialInvoiceReceipt): void;
    handleEmailNotificationForWalletTopUp(payload: SendPartialInvoiceReceipt): void;
}
