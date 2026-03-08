import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('email_provider')
    .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade').unique(),
    )
    .addColumn('access_token', 'varchar', (col) => col.notNull())
    .addColumn('refresh_token', 'varchar', (col) => col.notNull())
    .addColumn('token_type', 'varchar', (col) => col.notNull())
    .addColumn('refresh_token_expires_in', 'integer', (col) => col.notNull())
    .addColumn('scope', 'varchar', (col) => col.notNull())
    .addColumn('history_id', 'varchar')
    .addColumn('stop_watch', 'boolean', (col) => col.defaultTo(false).notNull())
    .addColumn('expiry_date', 'bigint', (col) => col.notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();

  await db.schema
    .createIndex('email_provider_merchant_reference_index')
    .on('email_provider')
    .column('merchant_reference')
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('email_provider').execute();
}
