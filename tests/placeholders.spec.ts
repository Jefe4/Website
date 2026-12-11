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

test('preview and local builds pass, and the production gate passes on the real built pages because the hero shows no sample (r3, 11 Dec 2026)', () => {
  // Test mode = a build with neither VERCEL_ENV=production nor VERCEL_GIT_COMMIT_REF=main.
  const preview = check({ VERCEL_GIT_COMMIT_REF: 'feat/portfolio-static-2026-11-30', VERCEL_ENV: 'preview' });
  expect(preview.status, preview.out).toBe(0);
  expect(preview.out).toMatch(/Built pages \(out\/\): 0 occurrence/);
  expect(preview.out).toMatch(/Source copy: 0 occurrence/);

  // Production, with the production-only hero checks switched on (lowercase brackets, the sample marker, LIVE_FEEDS = false):
  // 0 found, because nothing in the built home is a sample. The same checks still fail on a sample (next test).
  const main = check({ ...MAIN_PROD });
  expect(main.status, main.out).toBe(0);
  expect(main.out).toMatch(/Built pages \(out\/\): 0 occurrence/);
  expect(main.out).toMatch(/OK: main\/production \(none found\)/);
  expect(main.out).not.toMatch(/FAIL/);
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

test('the build-time guard throws on a production env when the hero declares a part that renders sample text, and does nothing otherwise', async () => {
  const { assertNoSampleInProduction, isProtectedBuild } = await import('../lib/space/guard');
  expect(isProtectedBuild({ VERCEL_ENV: 'production' })).toBe(true);
  expect(isProtectedBuild({ VERCEL_GIT_COMMIT_REF: 'main' })).toBe(true);
  expect(isProtectedBuild({ VERCEL_ENV: 'preview', VERCEL_GIT_COMMIT_REF: 'feat/x' })).toBe(false);
  // Nothing declared (the hero as built now): production passes.
  expect(() => assertNoSampleInProduction([], { VERCEL_ENV: 'production' })).not.toThrow();
  expect(() => assertNoSampleInProduction([], { VERCEL_GIT_COMMIT_REF: 'main' })).not.toThrow();
  // A sample part declared: production (either variable) throws and names the part; test mode and previews do not.
  expect(() => assertNoSampleInProduction(['news panel'], { VERCEL_ENV: 'production' })).toThrow(/production build.*news panel/);
  expect(() => assertNoSampleInProduction(['news panel', 'status panel'], { VERCEL_GIT_COMMIT_REF: 'main' })).toThrow(/news panel, status panel/);
  expect(() => assertNoSampleInProduction(['news panel'], {})).not.toThrow();
  expect(() => assertNoSampleInProduction(['news panel'], { VERCEL_ENV: 'preview', VERCEL_GIT_COMMIT_REF: 'feat/x' })).not.toThrow();
});

test('the hero source declares no sample parts, calls the guard, and the built home carries no sample marker', async () => {
  const { readFileSync } = await import('node:fs');
  const hero = readFileSync(join(process.cwd(), 'components/space/SpaceHero.tsx'), 'utf8');
  expect(hero).toMatch(/const SAMPLE_PARTS: readonly string\[\] = \[\];/);
  expect(hero).toMatch(/assertNoSampleInProduction\(SAMPLE_PARTS\)/);
  const html = readFileSync(join(process.cwd(), 'out/index.html'), 'utf8');
  expect(html).not.toMatch(/data-feed-[pw]=/);
  expect(html).not.toMatch(/data-sh-(ai|status|exploited|places|down|todo)/);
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
