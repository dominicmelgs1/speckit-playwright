# Plan

- Stack: Playwright + TypeScript for UI and API (request); dotenv for env; @faker-js/faker (seeded) for data; Zod for API schema validation; Allure+JUnit+HTML reporters; eslint+prettier.
- Env: TEST_ENV=dev|qa|stage; load .env and .env.$TEST_ENV; baseURL and apiBaseURL resolved at runtime.
- Config: playwright.config.ts defines projects (chromium, firefox, webkit), retries, shard, trace/video on retry, artifacts.
- Utilities: apiClient (auth headers, retries/backoff, zod parsing), dataFactory (faker), logger, custom helpers.
- Tests: tags @smoke @regression; fast PR smoke, nightly regression.
- Docker/CI: Dockerfile from mcr.microsoft/playwright:stable; npm ci + npx playwright install --with-deps; Jenkinsfile pipeline (matrix by browser/env) and artifacts.
