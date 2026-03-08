import Joi from 'joi';
import { Insertable, Selectable, Updateable } from 'kysely';
import { Wallet } from '../../databaseTypes/db';
export type UpdateableWallet = Updateable<Wallet>;
export type InsertableWallet = Insertable<Wallet>;
export type SelectableWallet = Selectable<Wallet>;
export type QueryableWallet = Selectable<Wallet> & {
    to: Date;
    from: Date;
    page: number;
    size: number;
};
export type CreateWalletDto = Omit<InsertableWallet, 'reference'>;
export type IncrementWalletDto = {
    balance?: number;
    bonusBalance?: number;
    lienBalance?: number;
};
export type FundWalletDto = {
    totalAmount: number;
    description?: string;
    status?: 'paid' | 'partially_paid';
};
export declare const queryWalletSchema: Joi.ObjectSchema<QueryableWallet>;
export declare const fundWalletSchema: Joi.ObjectSchema<FundWalletDto>;
