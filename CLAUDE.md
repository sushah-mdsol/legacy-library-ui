# Library Manager UI

## Commands
- Install: `yarn install` (Node 10)
- Dev: `yarn start` (UI on :3000, API on :3001)
- Test: `yarn test` (Jest). End to end: `yarn e2e` (Cypress, needs the dev server running)
- Lint: `yarn lint` and `yarn flow`. Flow is enforced in CI, every file must have `// @flow`.

## Architecture
- UI components come from the `@gridwerks/ui` npm package (v2). Import `{ Select, Table, Modal }` from it.
- All screens use the wrappers in `src/components/common/`. Never import from the design library directly in a screen.
- State lives in Redux. Components never call the API directly; go through `actionCreators/`.
- Page size defaults to `PAGE_SIZE` in `src/config.js` and is sent to the API as `?limit=`.
- There are three screens: books, book form and loans.

## Conventions
- Dates are always ISO `YYYY-MM-DD`.
- Do not add `// eslint-disable` comments.
- Money is stored as integer cents.
