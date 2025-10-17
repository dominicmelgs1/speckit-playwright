import { Page, Route, Request } from '@playwright/test';

type MockHandler = (req: Request) => Promise<unknown> | unknown;

export async function routeMock(
  page: Page,
  url: RegExp | string,
  handler: MockHandler,
) {
  await page.route(url, async (route: Route, request: Request) => {
    const body = await handler(request);
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(body),
    });
  });
}

export async function unroute(page: Page, url: RegExp | string) {
  await page.unroute(url);
}
