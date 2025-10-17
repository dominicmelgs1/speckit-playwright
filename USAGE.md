# Playwright Framework Usage

## Prerequisites

- Node 18+
- Browsers: `npx playwright install --with-deps`

## Setup

1. Install deps: `npm ci`
2. Configure env (optional): create `.env` or `.env.<env>` with:
   - `BASE_URL=https://your.app`
   - `API_BASE_URL=https://api.your.app`
   - `TEST_ENV=dev`

## Commands

- All tests: `npm test`
- UI only: `npm run test:ui`
- API only: `npm run test:api`
- Smoke: `npm run test:smoke`
- Debug: `npm run test:debug`
- Headed: `npm run test:headed`
- Grep: `npm run test:grep "@ui & @smoke"`
- Shard: `npm run test:shard:2:1` / `:2`
- Report: `npm run report`

## Structure

- tests/ui, tests/api
- src/pages (BasePage, HomePage)
- src/utils (apiClient, dataFactory, logger, matchers, env, a11y, network)
- tests/auth.fixtures.ts (role-based fixtures)

## Auth (roles)

- Place storage states at `.auth/user.json` and `.auth/admin.json`.
- In specs: `import { test, expect } from '../auth.fixtures'` then use `test('...', async ({ userPage }) => { ... })`.

## A11y

- `checkA11y(page)` from `src/utils/a11y` returns axe results; assert on `violations`.

## API

- Use `ApiClient` with Zod schemas for contract validation.

## Test data (env-specific)

- Create directories per env: `src/test-data/dev`, `src/test-data/qa`, etc. Optional `src/test-data/common` for shared defaults.
- Add JSON files, e.g. `src/test-data/dev/users/admin.json`.
- Load in tests: `import { readJson } from './src/utils/testData'; const admin = readJson('users/admin');`.
- Switch env via `TEST_ENV` (`.env` or CI). The loader resolves `src/test-data/<TEST_ENV>/...` and falls back to `src/test-data/common` if enabled.

## Visuals

- Use `await expect(page).toHaveScreenshot()` to create/compare snapshots.

## CI

- Jenkins stages: install → lint → typecheck → tests (per browser) → archive reports (HTML/JUnit/Allure).

## Contributing

- Run `npm run lint` and `npm run format` before commit.
- Optional: set up Husky pre-commit hooks: `npx husky install && npx husky add .husky/pre-commit "npx lint-staged"`.
