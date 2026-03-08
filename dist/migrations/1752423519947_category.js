"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createTable('category')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade'))
        .addColumn('name', 'varchar')
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addUniqueConstraint('unique_category_name', ['merchant_reference', 'name'])
        .execute();
    await db.schema
        .createIndex('category_merchant_reference_index')
        .on('category')
        .column('merchant_reference')
        .execute();
}
async function down(db) {
    await db.schema.dropTable('category').execute();
}
//# sourceMappingURL=1752423519947_category.js.map