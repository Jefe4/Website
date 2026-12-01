import { test, expect } from '@playwright/test';
import { spawnSync } from 'node:child_process';

function check(extra: Record<string, string | undefined>) {
  const env = { ...process.env };
  for (const [k, v] of Object.entries(extra)) {
    if (v === undefined) delete env[k];
    else env[k] = v;
  }
  const r = spawnSync(process.execPath, ['scripts/check-placeholders.mjs'], {
    encoding: 'utf8',
    env,
  });
  return { status: r.status, out: `${r.stdout}${r.stderr}` };
}

test('placeholder guard: preview and local builds pass; main and production fail while placeholders remain', () => {
  const preview = check({ VERCEL_GIT_COMMIT_REF: 'feat/portfolio-static-2026-11-30', VERCEL_ENV: 'preview' });
  expect(preview.status, preview.out).toBe(0);
  expect(preview.out).toMatch(/Built pages \(out\/\): 44 occurrence/);
  expect(preview.out).toMatch(/Source copy: 44 occurrence/);
  expect(preview.out).toMatch(/OK: preview\/local/);

  const local = check({ VERCEL_GIT_COMMIT_REF: undefined, VERCEL_ENV: undefined });
  expect(local.status, local.out).toBe(0);

  const main = check({ VERCEL_GIT_COMMIT_REF: 'main', VERCEL_ENV: 'preview' });
  expect(main.status, main.out).toBe(1);
  expect(main.out).toMatch(/FAIL: 44 placeholder/);

  const prod = check({ VERCEL_GIT_COMMIT_REF: 'feat/portfolio-static-2026-11-30', VERCEL_ENV: 'production' });
  expect(prod.status, prod.out).toBe(1);
  expect(prod.out).toMatch(/FAIL: 44 placeholder/);
});
