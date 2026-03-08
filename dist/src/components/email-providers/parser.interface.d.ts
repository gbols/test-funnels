export interface TransactionData {
    action: 'credit' | 'debit';
    amount: number;
    invoiceNarration: string;
    description?: string;
    resolution: 'linked' | 'manual' | 'auto';
    metadata: any;
}
