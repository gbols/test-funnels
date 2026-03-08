import { InvoiceAction } from '../../databaseTypes/db';
import { KyselyDB } from '../../database/database';
import { CreateActionDto, SelectableAction, UpdateableAction, UpdateableActionWithContent } from './action.dto';
import { PaginationResult } from '../shared/pagination';
import { PaginationService } from '../shared/pagination';
import { PlatformService } from '../platform/platform.service';
import { DbManager } from '../shared/dbOrTx';
import { Options } from 'src/types/options.types';
import { InvoiceService } from '../invoices/invoice.service';
import { CustomerService } from '../customers/customer.service';
export declare class ActionService {
    private db;
    private readonly paginationService;
    private readonly invoiceService;
    private readonly customerService;
    private readonly dbManager;
    private readonly platformService;
    baseFields: (keyof InvoiceAction)[];
    readonly model = "invoiceAction";
    private readonly logger;
    constructor(db: KyselyDB, paginationService: PaginationService, invoiceService: InvoiceService, customerService: CustomerService, dbManager: DbManager, platformService: PlatformService);
    create(createActionDto: CreateActionDto, merchantReference: string, options?: Options): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        status: "pending" | "completed";
        invoiceNarration: string;
        content: import("../../databaseTypes/db").JsonValue;
    }>;
    findAll(options: UpdateableAction): Promise<PaginationResult<SelectableAction>>;
    findOne(reference: string, merchantReference: string): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        status: "pending" | "completed";
        invoiceNarration: string;
        content: import("../../databaseTypes/db").JsonValue;
    }>;
    update(reference: string, merchantReference: string, updateActionDto: UpdateableActionWithContent): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        status: "pending" | "completed";
        invoiceNarration: string;
        content: import("../../databaseTypes/db").JsonValue;
    }>;
    handleRetryReceipt(action: UpdateableActionWithContent, merchantReference: string): Promise<void>;
    retryAction(reference: string, merchantReference: string, updateActionDto: UpdateableActionWithContent): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        status: "pending" | "completed";
        invoiceNarration: string;
        content: import("../../databaseTypes/db").JsonValue;
    }>;
}
