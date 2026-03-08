"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createTable('email_provider')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade').unique())
        .addColumn('access_token', 'varchar', (col) => col.notNull())
        .addColumn('refresh_token', 'varchar', (col) => col.notNull())
        .addColumn('token_type', 'varchar', (col) => col.notNull())
        .addColumn('refresh_token_expires_in', 'integer', (col) => col.notNull())
        .addColumn('scope', 'varchar', (col) => col.notNull())
        .addColumn('history_id', 'varchar')
        .addColumn('stop_watch', 'boolean', (col) => col.defaultTo(false).notNull())
        .addColumn('expiry_date', 'bigint', (col) => col.notNull())
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
    await db.schema
        .createIndex('email_provider_merchant_reference_index')
        .on('email_provider')
        .column('merchant_reference')
        .execute();
}
async function down(db) {
    await db.schema.dropTable('email_provider').execute();
}
//# sourceMappingURL=1752678435145_email-provider.js.map