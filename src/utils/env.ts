import { z } from 'zod';

const EnvSchema = z.object({
  TEST_ENV: z.string().default('qa'),
  BASE_URL: z.string().url(),
  API_BASE_URL: z.string().url().optional(),
});

export type AppEnv = z.infer<typeof EnvSchema>;

export const getEnv = (): AppEnv => EnvSchema.parse(process.env);

export const getResolvedEnv = () => {
  const env = getEnv();
  return {
    ...env,
    apiBaseURL: env.API_BASE_URL || env.BASE_URL,
  };
};
