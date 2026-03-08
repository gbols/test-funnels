"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema.createType('product_type').asEnum(['services', 'goods']).execute();
    await db.schema
        .createTable('product')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade'))
        .addColumn('category_reference', 'varchar', (col) => col.references('category.reference').onDelete('set null'))
        .addColumn('name', 'varchar(150)', (col) => col.notNull())
        .addColumn('description', 'varchar', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('images', (0, kysely_1.sql) `varchar[]`, (col) => col.defaultTo((0, kysely_1.sql) `'{}'`))
        .addColumn('price', (0, kysely_1.sql) `numeric(10,2)`, (col) => col.notNull())
        .addColumn('units', 'integer', (col) => col.check((0, kysely_1.sql) `units >= 0`))
        .addColumn('currency', (0, kysely_1.sql) `currency`, (col) => col.defaultTo('NGN').notNull())
        .addColumn('type', (0, kysely_1.sql) `product_type`, (col) => col.defaultTo('goods').notNull())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addUniqueConstraint('unique_product_name', ['merchant_reference', 'name'])
        .execute();
    await db.schema
        .createIndex('product_merchant_reference_index')
        .on('product')
        .column('merchant_reference')
        .execute();
    await db.schema
        .createIndex('category_product_reference_index')
        .on('product')
        .column('category_reference')
        .execute();
}
async function down(db) {
    await db.schema.dropTable('product').execute();
    await db.schema.dropType('product_type').execute();
}
//# sourceMappingURL=1752423519948_product.js.map