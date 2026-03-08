"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createTable('notification')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade'))
        .addColumn('event', 'varchar')
        .addColumn('information', 'jsonb', (col) => col.notNull())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
    await db.schema
        .createIndex('notification_merchant_reference_index')
        .on('notification')
        .column('merchant_reference')
        .execute();
}
async function down(db) {
    await db.schema.dropTable('notification').execute();
}
//# sourceMappingURL=1753964506886_notification.js.map