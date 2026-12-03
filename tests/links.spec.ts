import { test, expect } from '@playwright/test';
import { ROUTES, EXTERNAL_ALLOW, PROMPT_BUILDER, WORKFLOW_BENCH } from './routes';
import askData from '../data/ask-data.json';

test('link check: internal links resolve, external links are on the allow list', async ({ page, request }) => {
  const internal = new Map<string, string>();
  const external = new Set<string>();
  for (const route of [...ROUTES, PROMPT_BUILDER, WORKFLOW_BENCH]) {
    await page.goto(route);
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href') || ''));
    for (const h of hrefs) {
      if (/^(https?:|mailto:)/.test(h)) external.add(h);
      else internal.set(h.startsWith('#') ? route + h : h, route);
    }
  }
  // Addendum 4 check 6: every href in ask-data.json (entries and preset rows) is checked like a page link.
  const askHrefs = new Set<string>();
  for (const e of askData.entries) if ((e as { href?: string }).href) askHrefs.add((e as { href: string }).href);
  for (const pr of Object.values(askData.presets) as { ids_as_rows?: { href?: string }[] }[])
    for (const r of pr.ids_as_rows ?? []) if (r.href) askHrefs.add(r.href);
  for (const h of askHrefs) {
    if (/^https?:/.test(h)) external.add(h);
    else internal.set(h, 'ask-data.json');
  }
  const problems: string[] = [];
  for (const [href, from] of internal) {
    const [path, frag] = href.split('#');
    const res = await request.get(path || '/');
    if (res.status() !== 200) { problems.push(`${from} -> ${href}: HTTP ${res.status()}`); continue; }
    if (frag) {
      await page.goto(path || '/');
      if ((await page.locator(`[id="${frag}"]`).count()) === 0) problems.push(`${from} -> ${href}: no #${frag} on the page`);
    }
  }
  for (const h of external) if (!EXTERNAL_ALLOW.some((rx) => rx.test(h))) problems.push(`external not allowed: ${h}`);
  for (const h of external) if (/claude\.ai/.test(h)) problems.push(`claude.ai link still present: ${h}`);
  if (!internal.has(PROMPT_BUILDER)) problems.push('no link to /prompt-builder/ found');
  console.log(`[links] ${internal.size} internal targets checked, external: ${[...external].sort().join(', ')}`);
  expect(problems).toEqual([]);
});

test('Workflow Bench is linked as /workflow-bench/ from /projects/ and /control-room/, and resolves', async ({ page, request }) => {
  for (const route of ['/projects/', '/control-room/']) {
    await page.goto(route);
    await expect(page.locator('a[href="/workflow-bench/"]').first(), route).toBeAttached();
  }
  expect((await request.get('/workflow-bench/')).status()).toBe(200);
});

test('Prompt Builder is linked as /prompt-builder/ from Home, Board, Projects, Control room and /es, and resolves', async ({ page, request }) => {
  for (const route of ['/', '/board/', '/projects/', '/control-room/', '/es/']) {
    await page.goto(route);
    await expect(page.locator('a[href="/prompt-builder/"]').first(), route).toBeAttached();
    expect(await page.locator('a[href*="claude.ai"]').count(), route).toBe(0);
  }
  expect((await request.get('/prompt-builder/')).status()).toBe(200);
});
