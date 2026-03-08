import type { Kysely } from 'kysely';
export declare const reference: string;
export declare const merchant_prefix = "TOPUP";
export declare function seed(db: Kysely<any>): Promise<void>;
