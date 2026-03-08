"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createTable('mail_logs')
        .addColumn('reference', 'varchar', (col) => col.notNull().unique().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade'))
        .addColumn('message_id', 'varchar', (col) => col.notNull().unique())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
    await db.schema
        .createIndex('mail_logs_merchant_reference_index')
        .on('mail_logs')
        .column('merchant_reference')
        .execute();
}
async function down(db) {
    await db.schema.dropTable('mail_logs').execute();
}
//# sourceMappingURL=1754851003506_mail-logs.js.map