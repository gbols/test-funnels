import * as postmark from 'postmark';
import { Client } from 'postmark';
import { MailOptions, MailsServiceType } from './mails.interface';
export declare class MailsService implements MailsServiceType {
    private readonly options;
    readonly client: Client;
    readonly defaultMailOptions: {
        From: string;
        Subject: string;
        MessageStream: string;
    };
    constructor(options: Record<string, any>);
    sendEmail(mailOptions: MailOptions): Promise<postmark.Models.MessageSendingResponse>;
}
