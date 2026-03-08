"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.merchant_prefix = exports.reference = void 0;
exports.seed = seed;
const ulid_1 = require("ulid");
exports.reference = (0, ulid_1.ulid)();
exports.merchant_prefix = 'TOPUP';
async function seed(db) {
    await db
        .insertInto('merchant')
        .values({
        reference: exports.reference,
        prefix: exports.merchant_prefix,
        business_name: 'Sales Hotfunnels',
        business_registration_number: '380785483',
        business_type: 'commerce',
        terms_and_conditions: true,
        public_key: 'public-ZVb234cqRWUG8ARFdrhWecTI6e7Aj/4Rhka5jk8riCQ=',
        private_key: 'private-qAGtXnY2gKaBpwqmmkeoveg+eFItwka+Ek8oJu7MG+I=',
    })
        .onConflict((oc) => oc.column('prefix').doNothing())
        .execute();
}
//# sourceMappingURL=1768652455837_admin_merchant.js.map