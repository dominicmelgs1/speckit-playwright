import { FullConfig, request } from '@playwright/test';

export default async function globalSetup(_config: FullConfig) {
  // Placeholder for auth or data seeding. Keep fast for CI.
  if (process.env.GLOBAL_SETUP === 'skip') return;
  // Example: warm-up API
  const api = await request.newContext({
    baseURL: process.env.API_BASE_URL || process.env.BASE_URL,
  });
  await api.dispose();
}
