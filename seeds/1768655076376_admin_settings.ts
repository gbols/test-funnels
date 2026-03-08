import type { Kysely } from 'kysely';
import { ulid } from 'ulid';
import { reference as merchant_reference, merchant_prefix } from './1768652455837_admin_merchant';

export async function seed(db: Kysely<any>): Promise<void> {
  await db
    .insertInto('setting')
    .values({
      reference: ulid(),
      merchant_prefix,
      merchant_reference,
      email: 'sale@hotfunnels.net',
      account_number: '0138391725',
      account_name: 'Olagunju Gbolahan',
      bank_list_id: 14,
    })
    .onConflict((oc) => oc.column('merchant_prefix').doNothing())
    .execute();
}
