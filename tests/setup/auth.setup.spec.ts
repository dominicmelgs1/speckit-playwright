import { test } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

// This test suite runs first (project: setup) and creates storage state for all other projects
const STORAGE_STATE = '.auth/admin.json';

// Mark as @setup tag if you want to filter
// @setup

test('authenticate and save storage state', async ({ page }) => {
  const email = process.env.EMAIL!;
  const password = process.env.PASSWORD!;

  const login = new LoginPage(page);
  await login.goto();
  await login.login(email, password);

  // Wait for navigation or an element that exists only after login
  await page
    .waitForURL(/dashboard|home|panel/i, { timeout: 15000 })
    .catch(() => {});

  await page.context().storageState({ path: STORAGE_STATE });
});
