import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema.createType('product_type').asEnum(['services', 'goods']).execute();

  await db.schema
    .createTable('product')
    .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade'),
    )
    .addColumn('category_reference', 'varchar', (col) =>
      col.references('category.reference').onDelete('set null'),
    )
    .addColumn('name', 'varchar(150)', (col) => col.notNull())
    .addColumn('description', 'varchar', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('images', sql`varchar[]`, (col) => col.defaultTo(sql`'{}'`))
    .addColumn('price', sql`numeric(10,2)`, (col) => col.notNull())
    .addColumn('units', 'integer', (col) => col.check(sql`units >= 0`))
    .addColumn('currency', sql`currency`, (col) => col.defaultTo('NGN').notNull())
    .addColumn('type', sql`product_type`, (col) => col.defaultTo('goods').notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addUniqueConstraint('unique_product_name', ['merchant_reference', 'name'])
    .execute();

  await db.schema
    .createIndex('product_merchant_reference_index')
    .on('product')
    .column('merchant_reference')
    .execute();

  await db.schema
    .createIndex('category_product_reference_index')
    .on('product')
    .column('category_reference')
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('product').execute();
  await db.schema.dropType('product_type').execute();
}
