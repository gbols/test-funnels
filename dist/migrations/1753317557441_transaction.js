"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema.createType('action').asEnum(['credit', 'debit']).execute();
    await db.schema.createType('transaction_status').asEnum(['pending', 'completed']).execute();
    await db.schema.createType('resolution').asEnum(['linked', 'manual', 'auto']).execute();
    await db.schema
        .createTable('transaction')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade'))
        .addColumn('invoice_narration', 'varchar', (col) => col.references('invoice.narration').onDelete('cascade'))
        .addColumn('customer_reference', 'varchar', (col) => col.references('customer.reference').onDelete('cascade'))
        .addColumn('amount', (0, kysely_1.sql) `numeric(10,2)`, (col) => col.notNull())
        .addColumn('action', (0, kysely_1.sql) `action`, (col) => col.defaultTo('credit').notNull())
        .addColumn('resolution', (0, kysely_1.sql) `resolution`, (col) => col.defaultTo('auto').notNull())
        .addColumn('status', (0, kysely_1.sql) `transaction_status`, (col) => col.defaultTo('pending').notNull())
        .addColumn('currency', (0, kysely_1.sql) `currency`, (col) => col.defaultTo('NGN').notNull())
        .addColumn('description', 'varchar')
        .addColumn('metadata', 'jsonb')
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
    await db.schema
        .createIndex('transaction_merchant_reference_index')
        .on('transaction')
        .column('merchant_reference')
        .execute();
    await db.schema
        .createIndex('transaction_invoice_narration_index')
        .on('transaction')
        .column('invoice_narration')
        .execute();
    await db.schema
        .createIndex('transaction_customer_reference_index')
        .on('transaction')
        .column('customer_reference')
        .execute();
    await db.schema
        .createIndex('transaction_metadata_last_modified_index')
        .on('transaction')
        .expression((0, kysely_1.sql) `((metadata->>'lastModified'))`)
        .execute();
}
async function down(db) {
    await db.schema.dropTable('transaction').execute();
    await db.schema.dropType('transaction_status').execute();
    await db.schema.dropType('action').execute();
    await db.schema.dropType('resolution').execute();
}
//# sourceMappingURL=1753317557441_transaction.js.map