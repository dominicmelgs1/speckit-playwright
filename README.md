# Playwright TypeScript Framework

See USAGE.md for quick start, commands and examples.

## Structure

```
src/
  (locators are defined inline within Page Object classes)
  pages/           # Page Object Models (e.g. HomePage.ts) with inline locators
  utils/           # Reusable utilities (apiClient, dataFactory, logger, matchers)
tests/
  ui/              # UI specs (@ui, @smoke)
  api/             # API specs (@api, @smoke)
```

## Features

- Cross‑browser (Chromium/Firefox/WebKit) with retries, trace/video on retry
- Seeded Faker data generation (`seedFaker` + `buildUser`)
- API client wrapper with retries + Zod schema validation
- Custom matcher `toBeWithin`
- Allure + JUnit + HTML reporters
- Env-specific test data loader (`src/utils/testData`) resolving src/test-data/<TEST_ENV>/...

- Deterministic environment loading: `.env` + `.env.$TEST_ENV`
- Page Object Model structure (example: `HomePage`)

## Getting Started

1. Install deps:
   ```powershell
   npm ci
   ```
2. (Optional) Copy `.env.example` to `.env` and set `BASE_URL`, `API_BASE_URL`, `TEST_ENV`.
3. Run tests:
   ```powershell
   npm test             # All tests
   npm run test:ui      # UI only
   npm run test:api     # API only
   npm run test:smoke   # Tagged @smoke
   ```
4. Show last HTML report:
   ```powershell
   npm run report
   ```

## Docker

```powershell
docker build -t pwf .
docker run --rm -e BASE_URL -e API_BASE_URL -e TEST_ENV pwf
```

## CI

- Jenkins pipeline provided in `Jenkinsfile` (matrix by browser & env)
- Optionally add a GitHub Actions workflow: `.github/workflows/ci.yml`

### Pre-commit hooks

Husky + lint-staged are set up to run ESLint and Prettier on staged files.
If hooks are not running, ensure you have executed:

```powershell
npm run prepare
```

## Utilities

Import from the barrel:

```ts
import { ApiClient, buildUser, seedFaker, logger } from '../src/utils';
```

## Page Objects

Example usage in a spec:

```ts
import { HomePage } from '../../src/pages/HomePage';
const home = new HomePage(page);
await home.goto();
await home.assertLoaded();
```

## Matchers

`toBeWithin(min, max)` is auto-registered by importing `src/utils/matchers` inside a spec or in a global test setup.

## Notes

- Replace demo API calls in `tests/api/sample.api.spec.ts` with real endpoints.
- Extend POMs under `src/pages` as the test surface grows.
