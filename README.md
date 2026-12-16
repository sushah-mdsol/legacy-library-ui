# Library Manager UI

Internal tool for librarians to manage the catalogue and loans.

## Setup

    nvm use
    npm install
    npm start

The UI runs on http://localhost:4300 and the mock API on http://localhost:3001.
(The real API lives in the `shelfmaster-service` repo, you will need VPN. The mock is fine for dev.)

## Scripts

- `npm test` - Jest + Enzyme
- `npm run lint` - ESLint
- `npm run flow` - Flow (not enforced in CI)
- `npm run build` - production bundle

## Design library

UI components come from `src/gridwerks-ui` (Gridwerks UI). Do not edit those, they are copied from the shared repo.
Run `npm run cypress:open` for end to end tests.
