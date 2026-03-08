import { DB } from 'src/databaseTypes/db';
import { Transaction, Kysely } from 'kysely';
export type KyselyDB = Kysely<DB>;
export type KyselyTransaction = Transaction<DB>;
