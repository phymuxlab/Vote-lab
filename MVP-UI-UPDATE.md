# Vote Lab MVP UI update — 4 December 2026

## Included in this pass

- Reworked the public landing hero into a more product-led layout with an illustrative voter ballot preview and clear organiser/voter entry points.
- Replaced unsupported homepage counters (votes, events and institutions) with factual capability statements. The project did not have evidence for the old public counters.
- Expanded the feature section into six concise product capabilities based on existing application flows.
- Replaced the inactive CTA buttons with working links to registration, published elections and the FAQ.
- Rewrote FAQs to explain the actual distinction between Public Voting and Secure Voting. The copy does not claim identity verification for public browser-session voting.
- Added an organiser launch checklist to the dashboard, driven by the current organisation/election/category/nominee/published counts.
- Improved dashboard quick actions so each card has a clear destination and purpose.
- Removed the decorative, non-data-driven progress bar from dashboard statistic cards.
- Clarified that the public voting preview is illustrative, not a live election or real result.
- Added `.env.example` with the public Supabase settings, server-only secret, session secret and legal business detail placeholders.

## Existing functionality preserved

This pass does not replace or reset Supabase, change the database schema, alter election records, change authentication, change voting submission logic or change the token hashing migration. Existing routes and server actions are retained.

## Validation

The source archive was inspected and edited. A full lint/typecheck/production build could not be completed in this environment because dependency installation did not finish and the local `node_modules` directory was incomplete (`eslint` and the TypeScript executable were unavailable). Run the checks below on the target machine before deployment.

```bash
npm ci
npm run lint
npm run build
```

Then test the following on a Preview deployment with the Vote Lab Supabase project:

1. Register and sign in, including Google sign-in if configured.
2. Create an organisation and update its profile/logo.
3. Create an election and configure both public and secure registration modes.
4. Add categories and nominees.
5. Publish an election and open its public page.
6. Register a voter, receive a token, verify it and submit a ballot.
7. Confirm a token cannot be reused and results follow the configured visibility rules.
8. Confirm an organiser cannot access another organisation's elections or results.
9. Test the public voting flow on a phone-sized screen.

## Remaining launch decisions

- Replace business/legal placeholders in Vercel environment variables before real users rely on the legal pages.
- Confirm OAuth redirect URLs and production domain settings.
- Review the production checklist and the token migration deployment order. Do not re-run a migration that is already recorded as applied.
- Confirm election closing, result-release and data-retention policies with the organisation operating each election.
