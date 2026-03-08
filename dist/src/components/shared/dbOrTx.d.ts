import { KyselyDB, KyselyTransaction } from '../../types/kysley.types';
export declare class DbManager {
    dbOrTx(db: KyselyDB, trx?: KyselyTransaction): KyselyDB | KyselyTransaction;
    executeTx<T>(db: KyselyDB, callback: (trx: KyselyTransaction) => Promise<T>, options?: {
        existingTransaction?: KyselyTransaction;
    }): Promise<T>;
}
