export interface MailsServiceType {
    sendEmail(mailOptions: MailOptions): Promise<any>;
}
export interface MailOptions {
    To: string;
    From?: string;
    Subject?: string;
    HtmlBody?: string;
    TextBody?: string;
    MessageStream?: string;
    Tag?: string;
}
