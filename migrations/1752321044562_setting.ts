import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('setting')
    .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade').unique(),
    )
    .addColumn('merchant_prefix', 'varchar', (col) =>
      col.references('merchant.prefix').notNull().onDelete('cascade').unique(),
    )
    .addColumn('email', 'varchar')
    .addColumn('location', 'varchar')
    .addColumn('account_number', 'varchar')
    .addColumn('account_name', 'varchar')
    .addColumn('description', 'varchar')
    .addColumn('slogan', 'varchar')
    .addColumn('logo', 'varchar')
    .addColumn('instagram', 'varchar(100)')
    .addColumn('twitter', 'varchar(100)')
    .addColumn('whatsapp', 'varchar(100)')
    .addColumn('terms_and_conditions', 'text')
    .addColumn('primary_color', 'varchar(10)')
    .addColumn('secondary_color', 'varchar(10)')
    .addColumn('bank_list_id', 'integer', (col) =>
      col.references('bank_list.id').onDelete('cascade'),
    )
    .addColumn('biometric_enabled', 'boolean', (col) => col.defaultTo(false).notNull())
    .addColumn('email_sync', 'boolean', (col) => col.defaultTo(false).notNull())
    .addColumn('notification', sql`varchar[]`, (col) =>
      col.defaultTo(sql`ARRAY['in_app', 'email']::varchar[]`).notNull(),
    )
    .addColumn('customer_email', 'boolean', (col) => col.defaultTo(false).notNull())
    .addColumn('customer_phone', 'boolean', (col) => col.defaultTo(true).notNull())
    .addColumn('customer_address', 'boolean', (col) => col.defaultTo(true).notNull())
    .addColumn('customer_name', 'boolean', (col) => col.defaultTo(true).notNull())
    .addColumn('merchant_status', sql`varchar[]`, (col) =>
      col.defaultTo(sql`ARRAY[]::varchar[]`).notNull(),
    )
    .addColumn('merchant_status_enabled', 'boolean', (col) => col.defaultTo(false).notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();

  await db.schema
    .createIndex('setting_merchant_reference_index')
    .on('setting')
    .column('merchant_reference')
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('setting').execute();
}
