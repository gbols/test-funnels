"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema.createType('template_type').asEnum(['recurring', 'multiple']).execute();
    await db.schema.createType('template_status').asEnum(['active', 'inactive']).execute();
    await db.schema.createType('template_interval').asEnum(['weekly', 'monthly', 'daily']).execute();
    await db.schema
        .createTable('template')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade'))
        .addColumn('customer_reference', 'varchar', (col) => col.references('customer.reference').onDelete('cascade'))
        .addColumn('status', (0, kysely_1.sql) `template_status`, (col) => col.defaultTo('active').notNull())
        .addColumn('description', 'text')
        .addColumn('type', (0, kysely_1.sql) `template_type`, (col) => col.notNull().defaultTo('recurring'))
        .addColumn('interval', (0, kysely_1.sql) `template_interval`)
        .addColumn('unit', 'integer')
        .addColumn('next_send_at', 'timestamp')
        .addColumn('items', 'jsonb', (col) => col.notNull())
        .addColumn('metadata', 'jsonb')
        .addColumn('currency', (0, kysely_1.sql) `currency`, (col) => col.defaultTo('NGN').notNull())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
}
async function down(db) {
    await db.schema.dropTable('template').execute();
    await db.schema.dropType('template_type').execute();
    await db.schema.dropType('template_status').execute();
    await db.schema.dropType('template_interval').execute();
}
//# sourceMappingURL=1769526437603_templates.js.map