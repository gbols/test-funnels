import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema.createType('action').asEnum(['credit', 'debit']).execute();
  await db.schema.createType('transaction_status').asEnum(['pending', 'completed']).execute();
  await db.schema.createType('resolution').asEnum(['linked', 'manual', 'auto']).execute();

  await db.schema
    .createTable('transaction')
    .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade'),
    )
    .addColumn('invoice_narration', 'varchar', (col) =>
      col.references('invoice.narration').onDelete('cascade'),
    )
    .addColumn('customer_reference', 'varchar', (col) =>
      col.references('customer.reference').onDelete('cascade'),
    )
    .addColumn('amount', sql`numeric(10,2)`, (col) => col.notNull())
    .addColumn('action', sql`action`, (col) => col.defaultTo('credit').notNull())
    .addColumn('resolution', sql`resolution`, (col) => col.defaultTo('auto').notNull())
    .addColumn('status', sql`transaction_status`, (col) => col.defaultTo('pending').notNull())
    .addColumn('currency', sql`currency`, (col) => col.defaultTo('NGN').notNull())
    .addColumn('description', 'varchar')
    .addColumn('metadata', 'jsonb')
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();

  await db.schema
    .createIndex('transaction_merchant_reference_index')
    .on('transaction')
    .column('merchant_reference')
    .execute();

  await db.schema
    .createIndex('transaction_invoice_narration_index')
    .on('transaction')
    .column('invoice_narration')
    .execute();

  await db.schema
    .createIndex('transaction_customer_reference_index')
    .on('transaction')
    .column('customer_reference')
    .execute();

  await db.schema
    .createIndex('transaction_metadata_last_modified_index')
    .on('transaction')
    .expression(sql`((metadata->>'lastModified'))`)
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('transaction').execute();
  await db.schema.dropType('transaction_status').execute();
  await db.schema.dropType('action').execute();
  await db.schema.dropType('resolution').execute();
}
