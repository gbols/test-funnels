import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('mail_logs')
    .addColumn('reference', 'varchar', (col) => col.notNull().unique().primaryKey())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade'),
    )
    .addColumn('message_id', 'varchar', (col) => col.notNull().unique())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();

  await db.schema
    .createIndex('mail_logs_merchant_reference_index')
    .on('mail_logs')
    .column('merchant_reference')
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('mail_logs').execute();
}
