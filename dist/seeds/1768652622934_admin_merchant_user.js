"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seed = seed;
const ulid_1 = require("ulid");
const _1768652455837_admin_merchant_1 = require("./1768652455837_admin_merchant");
async function seed(db) {
    await db
        .insertInto('merchant_user')
        .values({
        reference: (0, ulid_1.ulid)(),
        merchant_reference: _1768652455837_admin_merchant_1.reference,
        first_name: 'Sales',
        last_name: 'Hotfunnels',
        phone: '+2347065633063',
        status: 'verified',
        email: 'sale@hotfunnels.net',
        nin: '12345678901',
        password: 'password',
    })
        .onConflict((oc) => oc.column('email').doNothing())
        .execute();
}
//# sourceMappingURL=1768652622934_admin_merchant_user.js.map