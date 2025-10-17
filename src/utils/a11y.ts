import AxeBuilder from '@axe-core/playwright';
import { Page } from '@playwright/test';

export async function checkA11y(
  page: Page,
  tags: string[] = ['wcag2a', 'wcag2aa'],
) {
  const results = await new AxeBuilder({ page }).withTags(tags).analyze();
  return results;
}
