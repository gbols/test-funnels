import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('platform')
    .addColumn('reference', 'varchar', (col) => col.primaryKey().notNull())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade'),
    )
    .addColumn('name', 'varchar')
    .addColumn('setting', 'jsonb', (col) => col.notNull())
    .addColumn('is_active', 'boolean', (col) => col.defaultTo(true).notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addUniqueConstraint('unique_merchant_name', ['merchant_reference', 'name'])
    .execute();

  await db.schema
    .createIndex('platform_merchant_reference_index')
    .on('platform')
    .column('merchant_reference')
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('platform').execute();
}
