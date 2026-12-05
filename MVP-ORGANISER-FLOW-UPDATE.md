# Vote Lab — Organiser Flow Update

This update improves the election setup and publishing experience without changing the database schema or existing election records.

## Included

- Added a launch checklist to the election workspace so organisers can see whether categories and nominees are ready.
- Added nominee counts to each category card.
- Publishing is now disabled in the interface until at least one category exists and every category has at least one nominee.
- The server action independently checks the election schedule, category list and nominee coverage before publishing. The checks run server-side and do not rely on the disabled button.
- Publishing now reports a success or a useful reason when the election is not ready.
- Added ownership and URL relationship checks to election settings, category creation, nominee creation and category detail routes/actions.
- Kept the existing public and secure voting modes and the existing token/voting implementation unchanged.

## No database migration required

All changes use the existing `elections`, `election_categories` and `nominees` tables. No table, column, policy, function or stored data was changed.

## Validation status

- Source files were reviewed after editing.
- A full TypeScript check could not complete because dependency installation timed out and the existing `node_modules` directory is incomplete. The global TypeScript compiler reports missing dependency type definitions, not a confirmed application-code error.
- Run `npm ci`, then `npx tsc --noEmit` and `npm run build` on a system with a complete install before deployment.

## Recommended manual checks

1. Open a draft election with no categories: publishing should be unavailable.
2. Add a category with no nominees: publishing should remain unavailable.
3. Add at least one nominee to every category: publishing should become available.
4. Try publishing with an invalid schedule or missing category/nominee data using a direct server action request: the server should reject it.
5. Verify a user cannot open another organisation's election settings or category/nominee routes by changing URL IDs.
6. Confirm existing public and secure voting flows still work after publishing.
