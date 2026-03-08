import type { Kysely } from 'kysely';
import { sql } from 'kysely';

//all migration column names must be in snake_case
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createType('business_type')
    .asEnum(['hospitality', 'commerce', 'basic'])
    .execute();

  await db.schema
    .createTable('merchant')
    .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
    .addColumn('prefix', 'varchar(10)', (col) => col.notNull().unique())
    .addColumn('business_name', 'varchar(100)', (col) => col.notNull())
    .addColumn('business_registration_number', 'varchar(100)')
    .addColumn('business_registration_number_verification_status', 'boolean', (col) =>
      col.defaultTo(false).notNull(),
    )
    .addColumn('registration_certificate', 'varchar')
    .addColumn('referral_code', 'varchar(50)')
    .addColumn('tin', 'varchar(50)')
    .addColumn('tin_verification_status', 'boolean', (col) => col.defaultTo(false))
    .addColumn('business_type', sql`business_type`, (col) => col.defaultTo('commerce').notNull())
    .addColumn('referee_funded', 'boolean', (col) => col.defaultTo(false).notNull())
    .addColumn('public_key', 'varchar', (col) => col.notNull().unique())
    .addColumn('private_key', 'varchar', (col) => col.notNull().unique())
    .addColumn('terms_and_conditions', 'boolean', (col) => col.defaultTo(false).notNull())
    .addColumn('metadata', 'jsonb')
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('merchant').execute();
  await db.schema.dropType('business_type').execute();
}
