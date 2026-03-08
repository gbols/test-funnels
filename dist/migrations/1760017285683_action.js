"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createTable('invoice_action')
        .addColumn('reference', 'varchar', (col) => col.primaryKey().notNull())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade'))
        .addColumn('invoice_narration', 'varchar', (col) => col.references('invoice.narration').onDelete('cascade').unique().notNull())
        .addColumn('status', (0, kysely_1.sql) `transaction_status`, (col) => col.defaultTo('pending').notNull())
        .addColumn('content', 'jsonb', (col) => col.notNull())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
    await db.schema
        .createIndex('invoice_action_invoice_narration_index')
        .on('invoice_action')
        .column('invoice_narration')
        .execute();
    await db.schema
        .createIndex('invoice_action_content_receipt_index')
        .on('invoice_action')
        .expression((0, kysely_1.sql) `((content->'receipt'->>'status'))`)
        .execute();
    await db.schema
        .createIndex('invoice_action_content_webhook_index')
        .on('invoice_action')
        .expression((0, kysely_1.sql) `((content->'webhook'->>'status'))`)
        .execute();
    await db.schema
        .createIndex('invoice_action_content_whatsapp_index')
        .on('invoice_action')
        .expression((0, kysely_1.sql) `((content->'whatsapp'->>'status'))`)
        .execute();
    await db.schema
        .createIndex('invoice_action_content_sms_index')
        .on('invoice_action')
        .expression((0, kysely_1.sql) `((content->'sms'->>'status'))`)
        .execute();
    await db.schema
        .createIndex('invoice_action_spreadsheet_sms_index')
        .on('invoice_action')
        .expression((0, kysely_1.sql) `((content->'spreadsheet'->>'status'))`)
        .execute();
}
async function down(db) {
    await db.schema.dropTable('invoice_action').execute();
}
//# sourceMappingURL=1760017285683_action.js.map