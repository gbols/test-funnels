import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createType('merchant_user_status')
    .asEnum(['pending', 'suspended', 'verified'])
    .execute();

  await db.schema
    .createTable('merchant_user')
    .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade'),
    )
    .addColumn('email', 'varchar', (col) => col.unique().notNull())
    .addColumn('phone', 'varchar', (col) => col.unique().notNull())
    .addColumn('password', 'varchar', (col) => col.notNull())
    .addColumn('first_name', 'varchar(100)', (col) => col.notNull())
    .addColumn('last_name', 'varchar(100)', (col) => col.notNull())
    .addColumn('nin', 'varchar(50)', (col) => col.notNull())
    .addColumn('nin_verification_status', 'boolean', (col) => col.notNull().defaultTo(false))
    .addColumn('status', sql`merchant_user_status`, (col) => col.defaultTo('pending').notNull())
    .addColumn('role', 'varchar', (col) => col.defaultTo('owner').notNull())
    .addColumn('refresh_token_version', 'integer', (col) => col.defaultTo(0).notNull())
    .addColumn('access_token_version', 'integer', (col) => col.defaultTo(0).notNull())
    .addColumn('metadata', 'jsonb')
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('merchant_user').execute();
  await db.schema.dropType('merchant_user_status').execute();
}
