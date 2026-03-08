"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seed = seed;
async function seed(db) {
    await db
        .insertInto('bank_list')
        .values([
        {
            name: 'Access Bank',
            email: 'info@accessbankplc.com',
        },
        {
            name: 'First Bank of Nigeria',
            email: 'info@firstbanknigeria.com',
        },
        {
            name: 'Guaranty Trust Bank(GTB)',
            email: 'GeNS@gtbank.com',
        },
        {
            name: 'Heritage Bank',
            email: 'info@heritagebank.com',
        },
        {
            name: 'Keystone Bank',
            email: 'info@keystonebank.com',
        },
        {
            name: 'Polaris Bank',
            email: 'info@polarisbank.com',
        },
        {
            name: 'Providus Bank',
            email: 'info@providusbank.com',
        },
        {
            name: 'Zenith Bank',
            email: 'noreply@zenithbank.com',
        },
        {
            name: 'Sterling Bank',
            email: 'info@sterlingbank.com',
        },
        {
            name: 'Diamond Bank',
            email: 'info@diamondbank.com',
        },
        {
            name: 'Fidelity Bank',
            email: 'info@fidelitybank.com',
        },
        {
            name: 'UBA',
            email: 'alerts@ubagroup.com',
        },
        {
            name: 'Union Bank',
            email: 'info@unionbank.com',
        },
        {
            name: 'VFD MFB',
            email: 'notifications@vbank.ng',
        },
        {
            name: 'OPay',
            email: 'no-reply@opay-nigeria.com',
            inbound_support: false,
            outbound_support: false,
        },
        {
            name: 'Kuda',
            email: 'no-reply@kuda.com',
        },
        {
            name: 'Moniepoint',
            email: 'no-reply@moniepoint.com',
        },
    ])
        .onConflict((oc) => oc.column('name').doNothing())
        .execute();
}
//# sourceMappingURL=1752322252623_bank-list.js.map