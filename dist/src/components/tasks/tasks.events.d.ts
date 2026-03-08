import { SelectableInvoice } from '../invoices/invoice.dto';
import { SelectableTransaction } from '../transactions/transaction.dto';
export declare class LinkTransactionEvent {
    readonly payload: SelectableTransaction;
    constructor(payload: SelectableTransaction);
}
export declare class SendPartialInvoiceReceipt {
    readonly payload: SelectableInvoice;
    constructor(payload: SelectableInvoice);
}
