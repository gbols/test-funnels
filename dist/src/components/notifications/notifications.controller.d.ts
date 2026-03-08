import { HttpStatus } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { QueryableNotification, MarkAsReadNotificationDto } from './notification.dto';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    findAll(merchantReference: string, query: QueryableNotification): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("../shared/pagination").PaginationResult<{
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            event: string | null;
            information: import("../../databaseTypes/db").JsonValue;
        }>;
    }>;
    markAsRead(merchantReference: string, markAsReadNotificationDto: MarkAsReadNotificationDto): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: import("kysely").DeleteResult[];
    }>;
    findOne(reference: string, merchantReference: string): {
        statusCode: HttpStatus;
        message: string;
        data: Promise<{
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            event: string | null;
            information: import("../../databaseTypes/db").JsonValue;
        }>;
    };
    remove(reference: string, merchantReference: string): {
        statusCode: HttpStatus;
        message: string;
        data: Promise<{
            createdAt: Date;
            merchantReference: string;
            reference: string;
            updatedAt: Date;
            event: string | null;
            information: import("../../databaseTypes/db").JsonValue;
        }>;
    };
}
