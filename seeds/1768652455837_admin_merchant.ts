import type { Kysely } from 'kysely';
import { ulid } from 'ulid';

export const reference = ulid();
export const merchant_prefix = 'TOPUP';

export async function seed(db: Kysely<any>): Promise<void> {
  await db
    .insertInto('merchant')
    .values({
      reference,
      prefix: merchant_prefix,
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
