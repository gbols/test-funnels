import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema.createType('currency').asEnum(['NGN']).execute();

  await db.schema
    .createTable('wallet')
    .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade').unique(),
    )
    .addColumn('balance', sql`numeric(10,2)`, (col) =>
      col
        .check(sql`balance >= 0`)
        .notNull()
        .defaultTo(0),
    )
    .addColumn('bonus_balance', sql`numeric(10,2)`, (col) =>
      col
        .check(sql`bonus_balance >= 0`)
        .notNull()
        .defaultTo(0),
    )
    .addColumn('lien_balance', sql`numeric(10,2)`, (col) =>
      col
        .check(sql`lien_balance >= 0`)
        .notNull()
        .defaultTo(0),
    )
    .addColumn('currency', sql`currency`, (col) => col.defaultTo('NGN').notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();

  await db.schema
    .createIndex('wallet_merchant_reference_index')
    .on('wallet')
    .column('merchant_reference')
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('wallet').execute();
  await db.schema.dropType('currency').execute();
}
