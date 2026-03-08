"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createTable('customer')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade'))
        .addColumn('name', 'varchar')
        .addColumn('phone', 'varchar(100)')
        .addColumn('email', 'varchar(150)')
        .addColumn('address', 'varchar')
        .addColumn('is_deleted', 'timestamp')
        .addColumn('consent', 'boolean', (col) => col.defaultTo(true).notNull())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addUniqueConstraint('unique_customer_email', ['merchant_reference', 'email'])
        .addUniqueConstraint('unique_customer_phone', ['merchant_reference', 'phone'])
        .execute();
    await db.schema
        .createIndex('customer_merchant_reference_index')
        .on('customer')
        .column('merchant_reference')
        .execute();
}
async function down(db) {
    await db.schema.dropTable('customer').execute();
}
//# sourceMappingURL=1753023630713_customer.js.map