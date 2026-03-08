import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createTable('customer')
    .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
    .addColumn('merchant_reference', 'varchar', (col) =>
      col.references('merchant.reference').notNull().onDelete('cascade'),
    )
    .addColumn('name', 'varchar')
    .addColumn('phone', 'varchar(100)')
    .addColumn('email', 'varchar(150)')
    .addColumn('address', 'varchar')
    .addColumn('is_deleted', 'timestamp')
    .addColumn('consent', 'boolean', (col) => col.defaultTo(true).notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addUniqueConstraint('unique_customer_email', ['merchant_reference', 'email'])
    .addUniqueConstraint('unique_customer_phone', ['merchant_reference', 'phone'])
    .execute();

  await db.schema
    .createIndex('customer_merchant_reference_index')
    .on('customer')
    .column('merchant_reference')
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('customer').execute();
}
