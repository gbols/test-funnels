"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seed = seed;
const ulid_1 = require("ulid");
const _1768652455837_admin_merchant_1 = require("./1768652455837_admin_merchant");
async function seed(db) {
    await db
        .insertInto('setting')
        .values({
        reference: (0, ulid_1.ulid)(),
        merchant_prefix: _1768652455837_admin_merchant_1.merchant_prefix,
        merchant_reference: _1768652455837_admin_merchant_1.reference,
        email: 'sale@hotfunnels.net',
        account_number: '0138391725',
        account_name: 'Olagunju Gbolahan',
        bank_list_id: 14,
    })
        .onConflict((oc) => oc.column('merchant_prefix').doNothing())
        .execute();
}
//# sourceMappingURL=1768655076376_admin_settings.js.map