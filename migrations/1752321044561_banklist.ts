import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('bank_list')
    .addColumn('id', 'serial', (col) => col.primaryKey().notNull())
    .addColumn('name', 'varchar', (col) => col.notNull().unique())
    .addColumn('email', 'varchar', (col) => col.notNull())
    .addColumn('logo', 'varchar')
    .addColumn('inbound_support', 'boolean', (col) => col.defaultTo(true).notNull())
    .addColumn('outbound_support', 'boolean', (col) => col.defaultTo(true).notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('bank_list').execute();
}
