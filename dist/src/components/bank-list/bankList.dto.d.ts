import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { BankList } from '../../databaseTypes/db';
export type UpdateableBankList = Updateable<BankList>;
export type InsertableBankList = Insertable<BankList>;
export type SelectableBankList = Selectable<BankList>;
export type QueryableBankList = Selectable<BankList> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type CreateBankListDto = Omit<InsertableBankList, 'reference' | 'merchantReference'>;
export declare const updateBankListSchema: Joi.ObjectSchema<{
    createdAt?: string | Date | undefined;
    email?: string | undefined;
    logo?: string | null | undefined;
    updatedAt?: string | Date | undefined;
    name?: string | undefined;
    id?: number | undefined;
    inboundSupport?: boolean | undefined;
    outboundSupport?: boolean | undefined;
}>;
export declare const createBankListSchema: Joi.ObjectSchema<CreateBankListDto>;
export declare const queryBankListSchema: Joi.ObjectSchema<QueryableBankList>;
