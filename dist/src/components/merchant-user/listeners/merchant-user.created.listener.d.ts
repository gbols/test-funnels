import { MerchantCreatedEvent } from 'src/components/auth/events/merchant-created.event';
import { MailsService } from 'src/components/mails/mails.service';
export declare class MerchantUserCreatedListener {
    private readonly mailsService;
    constructor(mailsService: MailsService);
    handleMerchantUserCreatedEvent(event: MerchantCreatedEvent): Promise<void>;
}
