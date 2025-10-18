# Playwright TypeScript Framework

Modern Playwright + TypeScript test framework with POMs, seeded data, API client, rich reporting, and CI hooks.

## Project Layout

```
src/
   pages/           # Page Objects (e.g. HomePage.ts, LoginPage.ts)
   utils/           # Reusable utilities (apiClient, dataFactory, logger, matchers, env)
tests/
   setup/           # Setup specs (create storage state)
   ui/              # UI specs
   api/             # API specs
```

## Key Features

- Cross‑browser (Chromium/Firefox/WebKit) projects + mobile emulation
- Tracing/video on retry; optional forced trace via CLI or UI
- Seeded Faker data (`seedFaker`, `buildUser`)
- API client with retries + Zod schema validation
- Custom matcher `toBeWithin`
- Allure + JUnit + HTML reporters
- Deterministic env loading: `.env` then `.env.$TEST_ENV`
- Setup project to generate storage state once for authenticated tests

## Environment

1. Copy `.env.example` to `.env` and set:
    - `BASE_URL` (e.g. https://admin.hebrewexpressions.com/)
    - `API_BASE_URL` (optional; defaults to BASE_URL)
    - `TEST_ENV` (dev|qa|stage)
    - `EMAIL`, `PASSWORD` for setup login
2. The config logs resolved values at startup for visibility.

## Scripts

- Install dependencies:
   ```powershell
   npm ci
   ```
- Run all tests:
   ```powershell
   npm test
   ```
- UI and API only:
   ```powershell
   npm run test:ui
   npm run test:api
   ```
- Open Playwright UI with trace recording on:
   ```powershell
   npm run pw:ui
   ```
- Run setup project in UI (creates `.auth/admin.json`):
   ```powershell
   npm run pw:setup
   ```
- Show last HTML report:
   ```powershell
   npm run report
   ```

## Storage State Setup

- `tests/setup/auth.setup.spec.ts` performs a real login using `EMAIL` and `PASSWORD` and saves `.auth/admin.json`.
- `playwright.config.ts` defines a `setup` project and makes all other projects depend on it while using that storage state.
- After running setup once, other specs start authenticated.

## Debugging and Trace Viewer

- Run interactively:
   ```powershell
   npx playwright test --ui
   npx playwright test --ui --trace on
   ```
- Inspector mode:
   ```powershell
   npx playwright test --debug
   ```
- Open a specific trace zip:
   ```powershell
   npx playwright show-trace .\test-results\<test-folder>\trace.zip
   ```

## Linting & Formatting

- ESLint v9 flat config with TypeScript + Playwright rules
- Prettier formatting
- Pre-commit hooks with Husky + lint-staged
   ```powershell
   npm run prepare
   ```

## CI

- Jenkins pipeline in `Jenkinsfile`
- GitHub Actions workflow `.github/workflows/ci.yml` (install, lint, tests, upload reports)

## Extending

- Add new POMs under `src/pages` and use in `tests/ui`
- Extend API contracts with Zod schemas and `ApiClient`
- Add matchers in `src/utils/matchers` and import in specs

## Troubleshooting

- “No tests found”: scripts were updated to target folders (`tests/ui`, `tests/api`) instead of grep filters. Use `npm run test:ui` / `npm run test:api`.
- Navigates to the wrong host: ensure `.env` has `BASE_URL` and `TEST_ENV`. We load `.env` first, then `.env.$TEST_ENV`. Config prints resolved values at startup.
- Login selectors fail: adjust `LoginPage` to match your app (use regex names or placeholders), or pause with `--debug` and inspect the roles/names.
