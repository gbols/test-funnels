"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.up = up;
exports.down = down;
const kysely_1 = require("kysely");
async function up(db) {
    await db.schema
        .createType('business_type')
        .asEnum(['hospitality', 'commerce', 'basic'])
        .execute();
    await db.schema
        .createTable('merchant')
        .addColumn('reference', 'varchar', (col) => col.notNull().primaryKey())
        .addColumn('prefix', 'varchar(10)', (col) => col.notNull().unique())
        .addColumn('business_name', 'varchar(100)', (col) => col.notNull())
        .addColumn('business_registration_number', 'varchar(100)')
        .addColumn('business_registration_number_verification_status', 'boolean', (col) => col.defaultTo(false).notNull())
        .addColumn('registration_certificate', 'varchar')
        .addColumn('referral_code', 'varchar(50)')
        .addColumn('tin', 'varchar(50)')
        .addColumn('tin_verification_status', 'boolean', (col) => col.defaultTo(false))
        .addColumn('business_type', (0, kysely_1.sql) `business_type`, (col) => col.defaultTo('commerce').notNull())
        .addColumn('referee_funded', 'boolean', (col) => col.defaultTo(false).notNull())
        .addColumn('public_key', 'varchar', (col) => col.notNull().unique())
        .addColumn('private_key', 'varchar', (col) => col.notNull().unique())
        .addColumn('terms_and_conditions', 'boolean', (col) => col.defaultTo(false).notNull())
        .addColumn('metadata', 'jsonb')
        .addColumn('created_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .addColumn('updated_at', 'timestamp', (col) => col.defaultTo((0, kysely_1.sql) `now()`).notNull())
        .execute();
}
async function down(db) {
    await db.schema.dropTable('merchant').execute();
    await db.schema.dropType('business_type').execute();
}
//# sourceMappingURL=1752315743890-merchant.js.map