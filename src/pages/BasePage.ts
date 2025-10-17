import { Page, expect, Locator } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  byTestId(id: string): Locator {
    return this.page.getByTestId(id);
  }

  async expectTitleContains(text: string) {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
  }

  async waitForIdle() {
    await this.page.waitForLoadState('networkidle');
  }
}
