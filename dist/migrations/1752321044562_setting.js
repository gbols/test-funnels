"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createTable('setting')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade').unique())
        .addColumn('merchant_prefix', 'varchar', (col) => col.references('merchant.prefix').notNull().onDelete('cascade').unique())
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
        .addColumn('bank_list_id', 'integer', (col) => col.references('bank_list.id').onDelete('cascade'))
        .addColumn('biometric_enabled', 'boolean', (col) => col.defaultTo(false).notNull())
        .addColumn('email_sync', 'boolean', (col) => col.defaultTo(false).notNull())
        .addColumn('notification', (0, kysely_1.sql) `varchar[]`, (col) => col.defaultTo((0, kysely_1.sql) `ARRAY['in_app', 'email']::varchar[]`).notNull())
        .addColumn('customer_email', 'boolean', (col) => col.defaultTo(false).notNull())
        .addColumn('customer_phone', 'boolean', (col) => col.defaultTo(true).notNull())
        .addColumn('customer_address', 'boolean', (col) => col.defaultTo(true).notNull())
        .addColumn('customer_name', 'boolean', (col) => col.defaultTo(true).notNull())
        .addColumn('merchant_status', (0, kysely_1.sql) `varchar[]`, (col) => col.defaultTo((0, kysely_1.sql) `ARRAY[]::varchar[]`).notNull())
        .addColumn('merchant_status_enabled', 'boolean', (col) => col.defaultTo(false).notNull())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
    await db.schema
        .createIndex('setting_merchant_reference_index')
        .on('setting')
        .column('merchant_reference')
        .execute();
}
async function down(db) {
    await db.schema.dropTable('setting').execute();
}
//# sourceMappingURL=1752321044562_setting.js.map