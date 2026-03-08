"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createTable('bank_list')
        .addColumn('id', 'serial', (col) => col.primaryKey().notNull())
        .addColumn('name', 'varchar', (col) => col.notNull().unique())
        .addColumn('email', 'varchar', (col) => col.notNull())
        .addColumn('logo', 'varchar')
        .addColumn('inbound_support', 'boolean', (col) => col.defaultTo(true).notNull())
        .addColumn('outbound_support', 'boolean', (col) => col.defaultTo(true).notNull())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
}
async function down(db) {
    await db.schema.dropTable('bank_list').execute();
}
//# sourceMappingURL=1752321044561_banklist.js.map