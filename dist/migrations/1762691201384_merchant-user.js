"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createType('merchant_user_status')
        .asEnum(['pending', 'suspended', 'verified'])
        .execute();
    await db.schema
        .createTable('merchant_user')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('merchant_reference', 'varchar', (col) => col.references('merchant.reference').notNull().onDelete('cascade'))
        .addColumn('email', 'varchar', (col) => col.unique().notNull())
        .addColumn('phone', 'varchar', (col) => col.unique().notNull())
        .addColumn('password', 'varchar', (col) => col.notNull())
        .addColumn('first_name', 'varchar(100)', (col) => col.notNull())
        .addColumn('last_name', 'varchar(100)', (col) => col.notNull())
        .addColumn('nin', 'varchar(50)', (col) => col.notNull())
        .addColumn('nin_verification_status', 'boolean', (col) => col.notNull().defaultTo(false))
        .addColumn('status', (0, kysely_1.sql) `merchant_user_status`, (col) => col.defaultTo('pending').notNull())
        .addColumn('role', 'varchar', (col) => col.defaultTo('owner').notNull())
        .addColumn('refresh_token_version', 'integer', (col) => col.defaultTo(0).notNull())
        .addColumn('access_token_version', 'integer', (col) => col.defaultTo(0).notNull())
        .addColumn('metadata', 'jsonb')
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
}
async function down(db) {
    await db.schema.dropTable('merchant_user').execute();
    await db.schema.dropType('merchant_user_status').execute();
}
//# sourceMappingURL=1762691201384_merchant-user.js.map