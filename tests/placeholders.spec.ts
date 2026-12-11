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

test('preview and local builds pass, and the production gate refuses the space home sample (r2, 11 Dec 2026)', () => {
  // Test mode = a build with neither VERCEL_ENV=production nor VERCEL_GIT_COMMIT_REF=main. The sample may be there.
  const preview = check({ VERCEL_GIT_COMMIT_REF: 'feat/portfolio-static-2026-11-30', VERCEL_ENV: 'preview' });
  expect(preview.status, preview.out).toBe(0);
  expect(preview.out).toMatch(/Built pages \(out\/\): 0 occurrence/);
  expect(preview.out).toMatch(/Source copy: 0 occurrence/);

  // Production with the hero still on its sample: FAIL, naming the lowercase placeholders, the marker and LIVE_FEEDS.
  // When the live feeds are on and the sample is no longer in the built home, this expectation goes back to status 0.
  const main = check({ ...MAIN_PROD });
  expect(main.status, main.out).toBe(1);
  expect(main.out).toMatch(/\[sample AI headline 1\]/);
  expect(main.out).toMatch(/data-feed-\*="sample"/);
  expect(main.out).toMatch(/LIVE_FEEDS is false/);
  expect(main.out).toMatch(/FAIL:/);
});

test('production guard on a throwaway tree: lowercase hero placeholders, the sample marker and LIVE_FEEDS=false each block; a clean hero passes', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ph-hero-'));
  try {
    mkdirSync(join(dir, 'out')); mkdirSync(join(dir, 'lib/space'), { recursive: true });
    const feeds = (on: boolean) => writeFileSync(join(dir, 'lib/space/feeds.ts'), 'export const LIVE_FEEDS = ' + on + ';\n');
    const page = (body: string) => writeFileSync(join(dir, 'out/index.html'), '<html><body>' + body + '<span>[ ok ]</span></body></html>');
    // 1 lowercase bracket placeholder only
    feeds(true); page('<p>[sample headline 1 for Europe]</p>');
    let r = check({ ...MAIN_PROD }, dir); expect(r.status, r.out).toBe(1); expect(r.out).toMatch(/sample headline 1 for Europe/);
    expect(check({ VERCEL_ENV: 'preview', VERCEL_GIT_COMMIT_REF: 'x' }, dir).status).toBe(0);
    // 2 the marker alone
    page('<section data-feed-p="sample">Hello</section>');
    r = check({ ...MAIN_PROD }, dir); expect(r.status, r.out).toBe(1); expect(r.out).toMatch(/data-feed-\*="sample"/);
    // 3 LIVE_FEEDS false alone
    feeds(false); page('<p>Hello</p>');
    r = check({ ...MAIN_PROD }, dir); expect(r.status, r.out).toBe(1); expect(r.out).toMatch(/LIVE_FEEDS is false/);
    // 4 clean: the control-room "[ ok ]" marks are not placeholders
    feeds(true); page('<p>Hello</p>');
    r = check({ ...MAIN_PROD }, dir); expect(r.status, r.out).toBe(0); expect(r.out).toMatch(/OK: main\/production \(none found\)/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('the build-time guard throws on a production env while LIVE_FEEDS is false, and does nothing in test mode', async () => {
  const { assertNoSampleInProduction, isProtectedBuild } = await import('../lib/space/guard');
  const { LIVE_FEEDS } = await import('../lib/space/feeds');
  expect(isProtectedBuild({ VERCEL_ENV: 'production' })).toBe(true);
  expect(isProtectedBuild({ VERCEL_GIT_COMMIT_REF: 'main' })).toBe(true);
  expect(isProtectedBuild({ VERCEL_ENV: 'preview', VERCEL_GIT_COMMIT_REF: 'feat/x' })).toBe(false);
  expect(() => assertNoSampleInProduction({})).not.toThrow();
  expect(() => assertNoSampleInProduction({ VERCEL_ENV: 'preview' })).not.toThrow();
  if (!LIVE_FEEDS) expect(() => assertNoSampleInProduction({ VERCEL_ENV: 'production' })).toThrow(/LIVE_FEEDS is false/);
  else expect(() => assertNoSampleInProduction({ VERCEL_ENV: 'production' })).not.toThrow();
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
