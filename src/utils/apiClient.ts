// Moved from project root to src/utils/apiClient.ts
import { APIRequestContext, expect, request } from '@playwright/test';
import { z } from 'zod';

export class ApiClient {
  private ctx!: APIRequestContext;
  constructor(
    private baseURL: string,
    private authToken?: string,
  ) {}

  async init() {
    this.ctx = await request.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: this.authToken
        ? { Authorization: `Bearer ${this.authToken}` }
        : {},
    });
    return this;
  }

  private async withRetry<T>(
    fn: () => Promise<T>,
    retries = 2,
    baseDelayMs = 300,
  ): Promise<T> {
    let lastErr: unknown;
    for (let i = 0; i <= retries; i++) {
      try {
        return await fn();
      } catch (e) {
        lastErr = e;
        if (i === retries) break;
        const delay = baseDelayMs * Math.pow(2, i);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
    throw lastErr;
  }

  async get<T>(path: string, schema?: z.ZodType<T>) {
    const res = await this.withRetry(() => this.ctx.get(path));
    expect(res.ok()).toBeTruthy();
    const json = await res.json();
    return schema ? schema.parse(json) : (json as T);
  }

  async post<T>(path: string, body: unknown, schema?: z.ZodType<T>) {
    const res = await this.withRetry(() => this.ctx.post(path, { data: body }));
    expect(res.ok()).toBeTruthy();
    const json = await res.json();
    return schema ? schema.parse(json) : (json as T);
  }

  async dispose() {
    await this.ctx.dispose();
  }
}

export const UserSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
});
