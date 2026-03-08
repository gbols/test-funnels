import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('invoice_action')
    .addColumn('reference', 'varchar', (col) => col.primaryKey().notNull())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade'),
    )
    .addColumn('invoice_narration', 'varchar', (col) =>
      col.references('invoice.narration').onDelete('cascade').unique().notNull(),
    )
    .addColumn('status', sql`transaction_status`, (col) => col.defaultTo('pending').notNull())
    .addColumn('content', 'jsonb', (col) => col.notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();

  await db.schema
    .createIndex('invoice_action_invoice_narration_index')
    .on('invoice_action')
    .column('invoice_narration')
    .execute();

  await db.schema
    .createIndex('invoice_action_content_receipt_index')
    .on('invoice_action')
    .expression(sql`((content->'receipt'->>'status'))`)
    .execute();

  await db.schema
    .createIndex('invoice_action_content_webhook_index')
    .on('invoice_action')
    .expression(sql`((content->'webhook'->>'status'))`)
    .execute();

  await db.schema
    .createIndex('invoice_action_content_whatsapp_index')
    .on('invoice_action')
    .expression(sql`((content->'whatsapp'->>'status'))`)
    .execute();

  await db.schema
    .createIndex('invoice_action_content_sms_index')
    .on('invoice_action')
    .expression(sql`((content->'sms'->>'status'))`)
    .execute();

  await db.schema
    .createIndex('invoice_action_spreadsheet_sms_index')
    .on('invoice_action')
    .expression(sql`((content->'spreadsheet'->>'status'))`)
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('invoice_action').execute();
}
