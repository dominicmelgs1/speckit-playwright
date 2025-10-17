# Tasks

## Setup

- [x] Initialize Node/TS project (package.json, tsconfig, scripts)
- [x] Add Playwright, TypeScript, dotenv, @faker-js/faker, zod, eslint, prettier, allure-playwright
- [X] Configure git hooks or CI lint check (optional)

## Framework Core

- [x] Create playwright.config.ts with cross-browser projects, retries, trace/video on retry, env loader, reporters
- [x] Create global-setup.ts (env init/auth placeholder)
- [x] Implement env management (.env + TEST_ENV var)
- [x] Implement reusable utilities (logger, matchers)
- [x] Implement Faker-based data factory (seeded)
- [x] Implement API client wrapper (auth, retries, Zod validation)

## Tests

- [x] Add sample UI spec (smoke @ui)
- [x] Add sample API spec (smoke @api)

## Docker/CI

- [x] Add Dockerfile (mcr.microsoft/playwright:stable)
- [x] Add .dockerignore
- [x] Add Jenkinsfile (matrix by browser/env, artifacts)
- [X] (Optional) Add GitHub Actions workflow

## Polish

- [x] Add .gitignore
- [x] Add .env.example
- [x] Add README with usage
- [x] Restructure into src/{locators,pages,utils} and tests/{ui,api} with POM
- [x] Implement HomePage POM + home.locators.ts and migrate sample specs
- [x] Update README to reflect structure
- [x] Remove old root-level utility/spec duplicates after migration
