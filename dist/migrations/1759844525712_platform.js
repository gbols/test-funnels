"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createTable('platform')
        .addColumn('reference', 'varchar', (col) => col.primaryKey().notNull())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade'))
        .addColumn('name', 'varchar')
        .addColumn('setting', 'jsonb', (col) => col.notNull())
        .addColumn('is_active', 'boolean', (col) => col.defaultTo(true).notNull())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addUniqueConstraint('unique_merchant_name', ['merchant_reference', 'name'])
        .execute();
    await db.schema
        .createIndex('platform_merchant_reference_index')
        .on('platform')
        .column('merchant_reference')
        .execute();
}
async function down(db) {
    await db.schema.dropTable('platform').execute();
}
//# sourceMappingURL=1759844525712_platform.js.map