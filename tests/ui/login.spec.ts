import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

// @ui @login
// Demonstrates Page Object usage
test('login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const email = process.env.EMAIL!;
  const password = process.env.PASSWORD!;
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL(/dashboard/);
});
