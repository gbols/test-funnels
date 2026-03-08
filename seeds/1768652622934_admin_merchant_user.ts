import type { Kysely } from 'kysely';
import { ulid } from 'ulid';
import { reference as merchant_reference } from './1768652455837_admin_merchant';

export async function seed(db: Kysely<any>): Promise<void> {
  await db
    .insertInto('merchant_user')
    .values({
      reference: ulid(),
      merchant_reference,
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
