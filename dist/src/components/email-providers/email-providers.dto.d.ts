import { Insertable, Selectable, Updateable } from 'kysely';
import { EmailProvider } from '../../databaseTypes/db';
export type UpdateableEmailProvider = Updateable<EmailProvider>;
export type InsertableEmailProvider = Insertable<EmailProvider>;
export type SelectableEmailProvider = Selectable<EmailProvider>;
export type SelectableEmailProviderWithMerchant = Selectable<EmailProvider> & {
    merchant: {
        prefix: string;
        reference: string;
    };
};
export type QueryableEmailProvider = Updateable<EmailProvider> & {
    to?: Date;
    from?: Date;
    page: number;
    size: number;
};
export type CallBackOptions = {
    code: string;
    state: string;
    reference: string;
};
export type CreateEmailProviderDto = Omit<InsertableEmailProvider, 'reference'>;
