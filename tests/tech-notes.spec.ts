import { test, expect } from '@playwright/test';
import { readFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const data = JSON.parse(readFileSync('data/portfolio-data.json', 'utf8'));
const snippets = JSON.parse(readFileSync('data/snippets.json', 'utf8')) as { project: string; file: string; lines: string; code: string; title: string; why: string }[];
const WITH_NOTES = data.projects.filter((p: any) => p.notes && !p.removed);
const PAGES: Record<string, string> = {
  Novum: '/work/novum/', 'Mission Control': '/work/mission-control/', 'Quantum lab': '/work/quantum-lab/',
  Watchtower: '/work/watchtower/', PenTesting: '/work/pentesting/', Commute: '/work/commute/',
  'Dog Watchdog': '/work/dog-watchdog/', Drone: '/work/drone/', Radar: '/work/radar/'
};
const REPOS: Record<string, string> = {
  'Dog Watchdog': 'Dog-Watchdog', 'Bitácora': 'Starter-Projects/Bitacora',
  'Mission Control': 'Mission-Control', 'Local Ops Router': 'Local-Ops-Router', 'Publish Kit': 'Publish-Kit',
};

test('every excerpt is exact text from its project file (skipped when the repository is not on this computer)', () => {
  let checked = 0;
  for (const s of snippets) {
    const f = join(homedir(), 'Projects', REPOS[s.project], s.file);
    if (!existsSync(f)) continue;
    const [a, b] = s.lines.split('-').map(Number);
    const lines = readFileSync(f, 'utf8').split('\n').slice(a - 1, b);
    const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^[ \t]*/)![0].length));
    expect(s.code, `${s.project} ${s.file}`).toBe(lines.map((l) => l.slice(indent)).join('\n'));
    checked++;
  }
  expect(checked === 0 || checked === snippets.length).toBe(true);
});

test('excerpt data: six short excerpts, each with a title, file, reason and no private paths', () => {
  expect(snippets.length).toBe(6);
  for (const s of snippets) {
    expect(s.title && s.file && s.why).toBeTruthy();
    expect(s.code.split('\n').length).toBeLessThanOrEqual(30);
    expect(s.code).not.toMatch(/\/Users\/|\/home\/|@gmail/);
    expect(data.projects.some((p: any) => p.name === s.project && p.notes)).toBe(true);
  }
});

test('project pages: Technical notes open by default on wide screens, closed on a phone, excerpts render as scrollable code', async ({ browser }) => {
  for (const [name, path] of Object.entries(PAGES)) {
    const wide = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await wide.goto(path);
    const d = wide.locator('details.tn-details');
    await expect(d, name).toHaveCount(1);
    await expect(d).toHaveJSProperty('open', true);
    const p = data.projects.find((x: any) => x.name === name);
    await expect(d).toContainText(p.notes.testing);
    for (const s of snippets.filter((x) => x.project === name)) {
      const pre = d.locator('pre.tn-pre', { hasText: s.code.split('\n')[0].trim() });
      await expect(pre).toHaveCount(1);
      await expect(pre).toHaveAttribute('tabindex', '0');
    }
    await wide.close();
    const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await phone.goto(path);
    await expect(phone.locator('details.tn-details')).toHaveJSProperty('open', false);
    await phone.close();
  }
});

test('/projects: cards with notes but no page get an expandable row; cards with a page do not', async ({ page }) => {
  await page.goto('/projects/');
  await page.getByRole('button', { name: 'Details', exact: true }).click();
  for (const p of WITH_NOTES) {
    const card = page.locator(`article[data-project="${p.name}"]`);
    await expect(card, p.name).toHaveCount(1);
    await expect(page.locator(`[data-drawer-for="${p.name}"] details.pf-notes`), p.name).toHaveCount(p.page ? 0 : 1);
  }
  // Publish Kit has had its own page since batch 5, so its excerpt now lives there instead of in a card row.
  await page.goto('/work/publish-kit/');
  await expect(page.locator('pre.tn-pre')).toHaveCount(1);
  await expect(page.locator('pre.tn-pre')).toContainText('github-token');
});

test('new pages show what is not done and never claim a picture', async ({ page }) => {
  await page.goto('/work/drone/');
  await expect(page.getByRole('heading', { name: 'What is not done' })).toBeVisible();
  // Drone now shows simulator pictures only (Addendum 9 item 3); each one says so in its alt text.
  // Addendum 12 adds one depth picture (alt also starts "Simulation:"); its raised crops are decorative (alt="", aria-hidden).
  const alts = await page.locator('main img:not(.dp-layer img)').evaluateAll((els) => els.map((e) => e.getAttribute('alt') || ''));
  expect(alts.length).toBe(9);
  await expect(page.locator('main .dp-layer img[alt=""]')).toHaveCount(3);
  for (const a of alts) expect(a).toMatch(/^Simulation:/);
  await expect(page.locator('main')).toContainText('No real flights, no purchases and no installs without approval');
  await page.goto('/work/dog-watchdog/');
  await expect(page.locator('main')).toContainText('no model trained yet');
  await expect(page.locator('pre.tn-pre')).toHaveCount(2);
});
