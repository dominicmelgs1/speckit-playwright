import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private heading: Locator;
  private getStartedLink: Locator;
  // private elementName : Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h1');
    this.getStartedLink = page.locator('a:get-started');
  }

  async goto() {
    await this.page.goto('/');
  }

  async assertLoaded() {
    await expect(this.heading).toBeVisible();
  }

  async uploadProfilePicture(filePath: string) {
    //
    await this.page.setInputFiles('input[type="file"]', filePath);
  }
}
