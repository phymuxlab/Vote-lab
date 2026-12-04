# Voter token security update

## What changed

- New voting tokens contain 16 uppercase hexadecimal characters (64 bits of randomness).
- The application stores only a SHA-256 hash of each new token.
- The plaintext token is returned once by the registration action so it can be shown to the voter.
- Verification accepts both existing 8-character tokens and new 16-character tokens.
- Existing 8-character database tokens are converted to SHA-256 hashes by the new migration.
- The registration action does not need a replacement: it already returns `token.token` from `generateVotingToken()`. The updated helper preserves that contract while returning the plaintext token only to the registration response.

## Required deployment order

1. Deploy the updated application code to Vercel.
2. Confirm the deployment is healthy.
3. Apply `supabase/migrations/20261204120000_hash_voter_tokens.sql` to the Vote Lab Supabase project.
4. Test registration and verification using a newly generated 16-character token.
5. If available, test an unused existing 8-character token that was issued before the migration.

**Do not apply the SQL migration before the updated application is deployed.** The previous application compares plaintext tokens and will no longer verify tokens after they have been hashed.

## Files changed

- `lib/voter-tokens.ts`
- `app/actions/verify-token.ts`
- `app/actions/vote/check-token.ts`
- `components/public/TokenVerificationForm.tsx`
- `supabase/migrations/20261204120000_hash_voter_tokens.sql`

`app/actions/vote/register.ts` was reviewed and does not require modification. It returns the generated token to the voter through `token.token`; the updated helper intentionally keeps that interface.

## Validation status

The archive was inspected and the token call sites in the project were reviewed. No full `npm install`, production build, or live database migration was run as part of preparing this package. Run `npm ci`, `npm run lint`, and `npm run build` on the target machine before deployment, and review any Vercel build log if a failure remains.
