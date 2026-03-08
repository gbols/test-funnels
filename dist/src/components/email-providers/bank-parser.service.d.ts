import { CheerioAPI } from 'cheerio';
import { TransactionData } from './parser.interface';
export declare class BanksParserService {
    getTransactionData(name: string, html: string, prefix: string): TransactionData | {
        action: "debit";
    } | undefined;
    getValue($: CheerioAPI, label: string, tag?: string): string;
    parseGTBankHTML(html: string, prefix: string, bankName: string): TransactionData | {
        action: 'debit';
    };
    configureNarration(narration: string, prefix: string): string;
    configureAmount(amount: string, bankName: string): number;
    parseMoniepointHTML(html: string, prefix: string): TransactionData | {
        action: 'debit';
    };
    parseKudaHTML(html: string, prefix: string): TransactionData | {
        action: 'debit';
    };
}
