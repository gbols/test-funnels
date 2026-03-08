import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { Notification } from '../../databaseTypes/db';
export type UpdateableNotification = Updateable<Notification>;
export type InsertableNotification = Insertable<Notification>;
export type SelectableNotification = Selectable<Notification>;
export type QueryableNotification = Selectable<Notification> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type CreateNotificationDto = Omit<InsertableNotification, 'reference'>;
export type MarkAsReadNotificationDto = {
    references: string[];
};
export declare const queryNotificationSchema: Joi.ObjectSchema<QueryableNotification>;
export declare const markAsReadNotificationSchema: Joi.ObjectSchema<MarkAsReadNotificationDto>;
