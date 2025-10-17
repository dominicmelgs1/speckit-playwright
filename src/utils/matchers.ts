// Moved from project root to src/utils/matchers.ts
import { expect } from '@playwright/test';

// Module augmentation: augment the Playwright test matchers via global namespace
declare global {
  namespace PlaywrightTest {
    interface Matchers<R> {
      toBeWithin(min: number, max: number): R;
    }
  }
}

expect.extend({
  toBeWithin(received: number, min: number, max: number) {
    const pass = received >= min && received <= max;
    return {
      pass,
      message: () => `expected ${received} to be within [${min}, ${max}]`,
    };
  },
});
