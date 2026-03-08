import { MerchantCreatedEvent } from '../events/merchant-created.event';
import { Cache } from 'cache-manager';
import { TokenService } from 'src/components/common/token';
import { MailsService } from 'src/components/mails/mails.service';
export declare class MerchantCreatedListener {
    private readonly cacheManager;
    private readonly mailsService;
    private readonly tokenService;
    constructor(cacheManager: Cache, mailsService: MailsService, tokenService: TokenService);
    handleMerchantCreatedEvent(event: MerchantCreatedEvent): Promise<void>;
    handleMerchantUserCreatedEvent(event: MerchantCreatedEvent): Promise<void>;
}
