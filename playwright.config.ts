import { defineConfig, devices } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';
import { getResolvedEnv } from './src/utils/env';

const TEST_ENV = process.env.TEST_ENV || 'dev'; //Default to dev if not set
const rootEnvPath = path.resolve(process.cwd(), '.env');
const envSpecificPath = path.resolve(process.cwd(), `.env.${TEST_ENV}`);
if (fs.existsSync(rootEnvPath)) dotenv.config({ path: rootEnvPath });
if (fs.existsSync(envSpecificPath)) dotenv.config({ path: envSpecificPath });
const resolved = getResolvedEnv();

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
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 5'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 12'] } },
  ],
  metadata: { TEST_ENV, apiBaseURL: resolved.apiBaseURL },
});
