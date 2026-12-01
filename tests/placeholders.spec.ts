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

test('placeholder guard: preview and local pass; main/production warn (default) and fail when PLACEHOLDER_GUARD=fail', () => {
  const preview = check({ VERCEL_GIT_COMMIT_REF: 'feat/portfolio-static-2026-11-30', VERCEL_ENV: 'preview' });
  expect(preview.status, preview.out).toBe(0);
  expect(preview.out).toMatch(/Built pages \(out\/\): 44 occurrence/);
  expect(preview.out).toMatch(/Source copy: 44 occurrence/);
  expect(preview.out).toMatch(/OK: preview\/local/);

  const local = check({ VERCEL_GIT_COMMIT_REF: undefined, VERCEL_ENV: undefined });
  expect(local.status, local.out).toBe(0);

  const main = check({ VERCEL_GIT_COMMIT_REF: 'main', VERCEL_ENV: 'preview' });
  expect(main.status, main.out).toBe(0);
  expect(main.out).toMatch(/WARNING: 44 placeholder/);
  expect(main.out).toMatch(/PLACEHOLDER_GUARD is 'warn'/);
  expect(main.out).not.toMatch(/\bFAIL:/);

  const prod = check({ VERCEL_GIT_COMMIT_REF: 'feat/portfolio-static-2026-11-30', VERCEL_ENV: 'production' });
  expect(prod.status, prod.out).toBe(0);
  expect(prod.out).toMatch(/WARNING: 44 placeholder/);

  const blocked = check({ VERCEL_GIT_COMMIT_REF: 'main', VERCEL_ENV: 'production', PLACEHOLDER_GUARD: 'fail' });
  expect(blocked.status, blocked.out).toBe(1);
  expect(blocked.out).toMatch(/FAIL: 44 placeholder/);
});
