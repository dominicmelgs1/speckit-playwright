import * as fs from 'fs';
import * as path from 'path';
import { getEnv } from './env';

export const getTestDataDir = (env?: string) =>
  path.resolve(process.cwd(), 'src', 'test-data', env ?? getEnv().TEST_ENV);

export function readJson<T = unknown>(
  name: string,
  opts?: { env?: string; fallbackToCommon?: boolean },
): T {
  const fileName = name.endsWith('.json') ? name : `${name}.json`;
  const primary = path.resolve(getTestDataDir(opts?.env), fileName);
  if (fs.existsSync(primary))
    return JSON.parse(fs.readFileSync(primary, 'utf-8')) as T;
  if (opts?.fallbackToCommon !== false) {
    const common = path.resolve(
      process.cwd(),
      'src',
      'test-data',
      'common',
      fileName,
    );
    if (fs.existsSync(common))
      return JSON.parse(fs.readFileSync(common, 'utf-8')) as T;
  }
  throw new Error(`Test data file not found. Expected at: ${primary}`);
}

export function filePath(name: string, env?: string) {
  const fileName = name.endsWith('.json') ? name : `${name}.json`;
  return path.resolve(getTestDataDir(env), fileName);
}
