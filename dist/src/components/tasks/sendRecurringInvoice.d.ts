import { OnModuleInit } from '@nestjs/common';
import { InvoiceService } from '../invoices/invoice.service';
import { TemplateService } from '../templates/templates.service';
import { KyselyDB } from 'src/database/database';
import { MerchantsService } from '../merchants/merchants.service';
import { NextRunAt } from './nextRunDate';
import dayjs from 'dayjs';
export declare class SendRecurringInvoiceService implements OnModuleInit {
    private readonly invoiceService;
    private readonly templateService;
    private readonly merchantService;
    private readonly db;
    private readonly nextRunAt;
    private readonly logger;
    constructor(invoiceService: InvoiceService, templateService: TemplateService, merchantService: MerchantsService, db: KyselyDB, nextRunAt: NextRunAt);
    onModuleInit(): void;
    sendRecurringInvoice(page?: number, today?: dayjs.Dayjs): Promise<void>;
}
