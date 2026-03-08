import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema.createType('template_type').asEnum(['recurring', 'multiple']).execute();
  await db.schema.createType('template_status').asEnum(['active', 'inactive']).execute();
  await db.schema.createType('template_interval').asEnum(['weekly', 'monthly', 'daily']).execute();

  await db.schema
    .createTable('template')
    .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade'),
    )
    .addColumn('customer_reference', 'varchar', (col) =>
      col.references('customer.reference').onDelete('cascade'),
    )
    .addColumn('status', sql`template_status`, (col) => col.defaultTo('active').notNull())
    .addColumn('description', 'text')
    .addColumn('type', sql`template_type`, (col) => col.notNull().defaultTo('recurring'))
    .addColumn('interval', sql`template_interval`)
    .addColumn('unit', 'integer')
    .addColumn('next_send_at', 'timestamp')
    .addColumn('items', 'jsonb', (col) => col.notNull())
    .addColumn('metadata', 'jsonb')
    .addColumn('currency', sql`currency`, (col) => col.defaultTo('NGN').notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('template').execute();
  await db.schema.dropType('template_type').execute();
  await db.schema.dropType('template_status').execute();
  await db.schema.dropType('template_interval').execute();
}
