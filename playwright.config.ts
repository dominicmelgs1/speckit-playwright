import { defineConfig, devices } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';
import { getResolvedEnv } from './src/utils/env';

const rootEnvPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(rootEnvPath)) dotenv.config({ path: rootEnvPath });
// After loading root .env, resolve TEST_ENV
const TEST_ENV = process.env.TEST_ENV || 'dev'; // Default to dev if not set
const envSpecificPath = path.resolve(process.cwd(), `.env.${TEST_ENV}`);
if (fs.existsSync(envSpecificPath)) dotenv.config({ path: envSpecificPath });
const resolved = getResolvedEnv();
const STORAGE_STATE = '.auth/admin.json';
console.log(
  `[playwright.config] Using BASE_URL=${resolved.BASE_URL} | API_BASE_URL=${resolved.apiBaseURL} | TEST_ENV=${TEST_ENV}`,
);

export default defineConfig({
  testDir: './tests', //Where tests are located
  fullyParallel: true, // Run test files in parallel
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0, // Retry failed tests
  workers: process.env.CI ? undefined : 4, // Number of parallel
  globalSetup: './global-setup.ts',
  reporter: [
    ['list'],
    ['junit', { outputFile: 'reports/junit/results.xml' }],
    ['html', { open: 'never', outputFolder: 'reports/html' }],
    ['allure-playwright'],
  ],
  use: {
    baseURL: resolved.BASE_URL,
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    testIdAttribute: 'data-testid',
    actionTimeout: 15_000,
  },
  projects: [
    // Setup project to create authenticated storage state
    {
      name: 'setup',
      testMatch: 'setup/**/*.spec.ts',
      use: { storageState: undefined },
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 12'], storageState: STORAGE_STATE },
      dependencies: ['setup'],
    },
  ],
  metadata: { TEST_ENV, apiBaseURL: resolved.apiBaseURL },
});
