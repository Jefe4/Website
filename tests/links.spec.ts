import { test, expect } from '@playwright/test';
import { ROUTES, EXTERNAL_ALLOW, PROMPT_BUILDER } from './routes';

test('link check: internal links resolve, external links are on the allow list', async ({ page, request }) => {
  const internal = new Map<string, string>();
  const external = new Set<string>();
  for (const route of [...ROUTES, PROMPT_BUILDER]) {
    await page.goto(route);
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href') || ''));
    for (const h of hrefs) {
      if (/^(https?:|mailto:)/.test(h)) external.add(h);
      else internal.set(h.startsWith('#') ? route + h : h, route);
    }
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
