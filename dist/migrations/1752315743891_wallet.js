"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema.createType('currency').asEnum(['NGN']).execute();
    await db.schema
        .createTable('wallet')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade').unique())
        .addColumn('balance', (0, kysely_1.sql) `numeric(10,2)`, (col) => col
        .check((0, kysely_1.sql) `balance >= 0`)
        .notNull()
        .defaultTo(0))
        .addColumn('bonus_balance', (0, kysely_1.sql) `numeric(10,2)`, (col) => col
        .check((0, kysely_1.sql) `bonus_balance >= 0`)
        .notNull()
        .defaultTo(0))
        .addColumn('lien_balance', (0, kysely_1.sql) `numeric(10,2)`, (col) => col
        .check((0, kysely_1.sql) `lien_balance >= 0`)
        .notNull()
        .defaultTo(0))
        .addColumn('currency', (0, kysely_1.sql) `currency`, (col) => col.defaultTo('NGN').notNull())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
    await db.schema
        .createIndex('wallet_merchant_reference_index')
        .on('wallet')
        .column('merchant_reference')
        .execute();
}
async function down(db) {
    await db.schema.dropTable('wallet').execute();
    await db.schema.dropType('currency').execute();
}
//# sourceMappingURL=1752315743891_wallet.js.map