import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createType('invoice_status')
    .asEnum(['pending', 'paid', 'partially_paid'])
    .execute();

  await db.schema.createType('invoice_type').asEnum(['single', 'funding']).execute();

  await db.schema
    .createTable('invoice')
    .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade'),
    )
    .addColumn('customer_reference', 'varchar', (col) =>
      col.references('customer.reference').onDelete('cascade'),
    )
    .addColumn('wallet_reference', 'varchar', (col) =>
      col.references('wallet.reference').onDelete('cascade'),
    )
    .addColumn('narration', 'varchar', (col) => col.notNull().unique())
    .addColumn('description', 'text')
    .addColumn('status', sql`invoice_status`, (col) => col.defaultTo('pending').notNull())
    .addColumn('merchant_status', 'varchar')
    .addColumn('type', sql`invoice_type`, (col) => col.defaultTo('single').notNull())
    .addColumn('items', 'jsonb', (col) => col.notNull())
    .addColumn('currency', sql`currency`, (col) => col.defaultTo('NGN').notNull())
    .addColumn('total_amount', sql`numeric(10,2)`, (col) =>
      col
        .notNull()
        .check(sql`total_amount >= 0`)
        .defaultTo(0),
    )
    .addColumn('paid_amount', sql`numeric(10,2)`, (col) =>
      col
        .check(sql`paid_amount >= 0`)
        .notNull()
        .defaultTo(0),
    )
    .addColumn('metadata', 'jsonb')
    .addColumn('name', 'varchar')
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();

  await db.schema
    .createIndex('invoice_merchant_reference_index')
    .on('invoice')
    .column('merchant_reference')
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('invoice').execute();
  await db.schema.dropType('invoice_type').execute();
  await db.schema.dropType('invoice_status').execute();
}
