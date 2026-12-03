import { test, expect } from '@playwright/test';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const SCRIPT = join(process.cwd(), 'scripts/check-placeholders.mjs');

function check(extra: Record<string, string | undefined>, cwd = process.cwd()) {
  const env = { ...process.env };
  for (const [k, v] of Object.entries(extra)) {
    if (v === undefined) delete env[k];
    else env[k] = v;
  }
  const r = spawnSync(process.execPath, [SCRIPT], { encoding: 'utf8', env, cwd });
  return { status: r.status, out: `${r.stdout}${r.stderr}` };
}

const MAIN_PROD = { VERCEL_GIT_COMMIT_REF: 'main', VERCEL_ENV: 'production' };

test('zero placeholders in the real build, and the production gate passes on main', () => {
  const preview = check({ VERCEL_GIT_COMMIT_REF: 'feat/portfolio-static-2026-11-30', VERCEL_ENV: 'preview' });
  expect(preview.status, preview.out).toBe(0);
  expect(preview.out).toMatch(/Built pages \(out\/\): 0 occurrence/);
  expect(preview.out).toMatch(/Source copy: 0 occurrence/);

  const main = check({ ...MAIN_PROD });
  expect(main.status, main.out).toBe(0);
  expect(main.out).toMatch(/OK: main\/production \(none found\)/);
  expect(main.out).not.toMatch(/WARNING|FAIL/);
});

test('the guard blocks main and production when a placeholder is injected, has no warn switch, and ignores preview', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ph-'));
  try {
    mkdirSync(join(dir, 'out'));
    writeFileSync(join(dir, 'out/index.html'), '<html><body><p>Hello [WHY YOU STARTED THIS, in your own words]</p><span>[ ok ]</span><script>var a=["X Y Z"]</script></body></html>');
    const blocked = check({ ...MAIN_PROD }, dir);
    expect(blocked.status, blocked.out).toBe(1);
    expect(blocked.out).toMatch(/FAIL: 1 placeholder/);

    const branch = check({ VERCEL_GIT_COMMIT_REF: 'main', VERCEL_ENV: 'preview' }, dir);
    expect(branch.status, branch.out).toBe(1);

    const prodOnly = check({ VERCEL_GIT_COMMIT_REF: 'feat/x', VERCEL_ENV: 'production' }, dir);
    expect(prodOnly.status, prodOnly.out).toBe(1);

    // The warn-only mode added on 2026-12-01 is gone: the old env switch no longer lets a build through.
    const warn = check({ ...MAIN_PROD, PLACEHOLDER_GUARD: 'warn' }, dir);
    expect(warn.status, warn.out).toBe(1);
    expect(warn.out).not.toMatch(/WARNING/);

    const preview = check({ VERCEL_GIT_COMMIT_REF: 'feat/x', VERCEL_ENV: 'preview' }, dir);
    expect(preview.status, preview.out).toBe(0);
    expect(preview.out).toMatch(/OK: preview\/local/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('code excerpts (<pre>) may contain brackets such as [A-Za-z0-9_]; the same text in prose is still a placeholder', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ph-'));
  try {
    mkdirSync(join(dir, 'out'));
    writeFileSync(join(dir, 'out/index.html'), '<html><body><pre><code>re.compile(r"[A-Za-z0-9_]{20,}") [A-Z ]*</code></pre></body></html>');
    const ok = check({ ...MAIN_PROD }, dir);
    expect(ok.status, ok.out).toBe(0);
    writeFileSync(join(dir, 'out/index.html'), '<html><body><pre><code>[A-Za-z0-9_]</code></pre><p>[Add the real text here]</p></body></html>');
    const blocked = check({ ...MAIN_PROD }, dir);
    expect(blocked.status, blocked.out).toBe(1);
    expect(blocked.out).toMatch(/FAIL: 1 placeholder/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
