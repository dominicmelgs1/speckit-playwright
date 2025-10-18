/* eslint-disable playwright/no-skipped-test */
import { test as base, Page, BrowserContext } from '@playwright/test';
import * as fs from 'fs';

const userState = '.auth/user.json';
const adminState = '.auth/admin.json';

type Fixtures = {
  userContext: BrowserContext;
  adminContext: BrowserContext;
  userPage: Page;
  adminPage: Page;
  loginPage: Page;
};

export const test = base.extend<Fixtures>({
  userContext: async ({ browser }, use) => {
    if (!fs.existsSync(userState)) {
      test.skip(true, 'Missing user storage state');
    }
    const ctx = await browser.newContext({ storageState: userState });
    await use(ctx);
    await ctx.close();
  },
  adminContext: async ({ browser }, use) => {
    if (!fs.existsSync(adminState)) {
      test.skip(true, 'Missing admin storage state');
    }
    const ctx = await browser.newContext({ storageState: adminState });
    await use(ctx);
    await ctx.close();
  },
  userPage: async ({ userContext }, use) => {
    const page = await userContext.newPage();
    await use(page);
    await page.close();
  },
  adminPage: async ({ adminContext }, use) => {
    const page = await adminContext.newPage();
    await use(page);
    await page.close();
  },
  // Add page here
  loginPage: async ({ userContext }, use) => {
    const page = await userContext.newPage();
    await use(page);
    await page.close();
  },
});

export const expect = test.expect;
