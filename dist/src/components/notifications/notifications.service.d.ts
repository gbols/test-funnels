import { Notification } from '../../databaseTypes/db';
import { KyselyDB } from '../../database/database';
import { CreateNotificationDto, QueryableNotification, SelectableNotification } from './notification.dto';
import { PaginationResult } from '../shared/pagination';
import { PaginationService } from '../shared/pagination';
import { DbManager } from '../shared/dbOrTx';
import { Options } from 'src/types/options.types';
export declare class NotificationsService {
    private db;
    private readonly paginationService;
    private readonly dbManager;
    baseFields: (keyof Notification)[];
    readonly model = "notification";
    constructor(db: KyselyDB, paginationService: PaginationService, dbManager: DbManager);
    create(createNotificationDto: CreateNotificationDto, merchantReference: string, options?: Options): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        event: string | null;
        information: import("../../databaseTypes/db").JsonValue;
    }>;
    findAll(options: QueryableNotification): Promise<PaginationResult<SelectableNotification>>;
    findOne(reference: string, merchantReference: string): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        event: string | null;
        information: import("../../databaseTypes/db").JsonValue;
    }>;
    remove(reference: string, merchantReference: string): Promise<{
        createdAt: Date;
        merchantReference: string;
        reference: string;
        updatedAt: Date;
        event: string | null;
        information: import("../../databaseTypes/db").JsonValue;
    }>;
    markAsRead(markAsReadNotificationDto: {
        references: string[];
    }, merchantReference: string): Promise<import("kysely").DeleteResult[]>;
}
