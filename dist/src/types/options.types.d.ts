import { ControlledTransaction } from 'kysely';
import { KyselyTransaction } from './kysley.types';
import { DB } from 'src/databaseTypes/db';
export type Options = {
    trx?: KyselyTransaction | ControlledTransaction<DB>;
    withLock?: boolean;
    watchOnly?: boolean;
};
