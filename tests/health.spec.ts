import { test, expect } from '@playwright/test';

// RES-9: the Health (Health Bot) case study. In progress, research and education only, redacted screenshots,
// no live link, no source link, no profile details (age, region), no outside requests.
const PAGE = '/work/health/';

test.describe('Health case study', () => {
  test('page: status, research-only notice, evidence, what it does, four pictures, closer', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1, name: 'Health' })).toBeVisible();
    await expect(page.locator('.d2178183 .d2240b9e')).toHaveText('Apps and tools · In progress');
    await expect(page.locator('#research-only')).toContainText('It is not a medical device and it does not give medical advice, diagnosis or treatment.');
    await expect(page.locator('#research-only')).toContainText('There is no public web demo');
    const ev = page.locator('.sc-evidence li');
    await expect(ev).toHaveCount(4);
    await expect(page.locator('.sc-evidence li').nth(0)).toContainText('15');
    await expect(page.locator('.sc-evidence li').nth(0)).toContainText('hand-picked papers in the curated demo shown here');
    await expect(page.locator('.sc-evidence li').nth(1)).toContainText('significant papers');
    await expect(page.locator('.sc-evidence li').nth(3)).toContainText('300');
    await expect(page.locator('.sc-evidence')).toContainText('Both counts come from the 7 December 2026 feed.');
    await expect(page.locator('#does h3')).toHaveText(['Body map and research inbox', 'Weekday digest and local notices', 'Claims and personal logs']);
    const imgs = page.locator('#sheet img');
    await expect(imgs).toHaveCount(4);
    for (const i of [0, 1, 2, 3]) expect(((await imgs.nth(i).getAttribute('alt')) ?? '').length).toBeGreaterThan(60);
    await expect(imgs.nth(2)).toHaveAttribute('alt', /Example data/);
    const hero = page.locator('img[src*="health-home-1440"]').first();
    await expect(hero).toHaveAttribute('width', '1440');
    await expect(hero).toHaveAttribute('height', '900');
    await expect(page.getByText('AI agents wrote most of the code under my direction. I decide what gets built and I approve anything that ships.')).toBeVisible();
    await expect(page.locator('#challenges h3')).toHaveCount(3);
  });

  test('page: no live link, no source link, no profile details, no off-topic content', async ({ page }) => {
    await page.goto(PAGE);
    const external = await page.locator('main a[href^="http"]').count();
    expect(external).toBe(0);
    const hrefs = await page.locator('main a').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href') ?? ''));
    for (const h of hrefs) expect(h, h).toMatch(/^(\/assets\/health-[a-z-]+-1440\.webp|#.*)$/);
    const body = await page.locator('body').innerText();
    expect(body).not.toMatch(/\bNOVA\b|Fairfax|Northern Virginia|\b25M\b|\babout 25\b|\b25-year/i);
    expect(body).not.toMatch(/kalshi|betting|sportsbook|polymarket|slatescores?|trading|\/Users\/|\/home\//i);
    expect(body).not.toMatch(/Morning, Jeffrey/);
  });

  test('page: loads with same-origin requests only', async ({ page }) => {
    const bad: string[] = [];
    page.on('request', (r) => { const u = r.url(); if (!u.startsWith('http://127.0.0.1') && !u.startsWith('http://localhost') && !u.startsWith('data:') && !u.startsWith('blob:')) bad.push(u); });
    await page.goto(PAGE, { waitUntil: 'networkidle' });
    expect(bad).toEqual([]);
  });

  test('page: opening a picture shows the large one and Escape closes it', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('#sheet a.sc-sheet-tile').first().click();
    await expect(page.locator('dialog.sc-dialog[open]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog.sc-dialog[open]')).toHaveCount(0);
  });

  test('/projects: the Health card is In progress, has a cover and links to the page; project count stays 39', async ({ page }) => {
    const portfolio = require('../data/portfolio-data.json') as { projects: { name: string }[] };
    expect(portfolio.projects).toHaveLength(39);
    await page.goto('/projects/');
    const card = page.locator('article[data-project="Health"]');
    await expect(card.locator('img.sc-thumb')).toHaveAttribute('alt', /^Health Bot home screen/);
    await expect(card).toContainText('In progress');
    await expect(card.locator('a[href="/work/health/"]').first()).toBeVisible();
  });

  test('projects.json links the Health row to the page', async () => {
    const data = require('../data/projects.json') as { projects: { name: string; links: { href: string }[] }[] };
    expect(data.projects.find((p) => p.name === 'Health')!.links[0].href).toMatch(/^\/work\/health\/?$/);
  });
  test('chat: knows Health Bot, says In progress, and keeps the research-only framing in its facts', () => {
    const E = require('../lib/chat-engine.js') as { ask: (d: unknown, q: string) => { kind: string; text: string } };
    const data = require('../data/chat-data.json');
    for (const q of ['tell me about health bot', 'what is Health?', 'healthbot']) {
      const r = E.ask(data, q);
      expect(r.kind, q).toBe('project');
      expect(r.text, q).toMatch(/Health \(In progress, Apps and tools\)/);
      expect(r.text, q).toMatch(/not medical advice/);
    }
    expect(E.ask(data, 'is health finished?').text).toMatch(/In progress/);
    const health = (data as { projects: { name: string }[] }).projects.find((p) => p.name === 'Health');
    expect(JSON.stringify(health)).not.toMatch(/Fairfax|Northern Virginia|NOVA\b|\b25M\b/);
  });
  test('curated demo: no 137 or 23 October wording, pictures are the curated screens, chat answers about the curated demo', async ({ page }) => {
    await page.goto(PAGE);
    const body = await page.locator('body').innerText();
    expect(body).not.toMatch(/\b137\b|23 October|October 23|installed (Mac )?app bundles|installed build bundles/i);
    await expect(page.locator('#screens')).toContainText('curated demo feed of 15 hand-picked papers');
    await expect(page.locator('#sheet')).toContainText('research inbox of 15 curated demo papers');
    const E = require('../lib/chat-engine.js') as { ask: (d: unknown, q: string) => { kind: string; id?: string; text: string } };
    const data = require('../data/chat-data.json');
    for (const q of ['curated demo', 'demo feed', 'hand-picked papers']) {
      const r = E.ask(data, q);
      expect(r.id, q).toBe('health-demo');
      expect(r.text, q).toMatch(/15 hand-picked papers/);
      expect(r.text, q).toMatch(/full daily archive keeps all 300 papers/);
      expect(r.text, q).not.toMatch(/installed/i);
    }
  });
});

test('Health paper detail view: section, caveat, three pictures, and no outside or source links', async ({ page }) => {
  await page.goto(PAGE);
  const sec = page.locator('#paper-detail');
  await expect(sec.getByRole('heading', { level: 2, name: 'Paper detail view' })).toBeVisible();
  await expect(sec).toContainText('272 of 272 tests passing');
  await expect(sec).toContainText('every quote comes from that paper');
  await expect(sec).toContainText('Full detail shows for papers with saved abstracts; newer feed papers show a title-only view until the pipeline stores abstracts.');
  await expect(sec.locator('h3')).toHaveCount(4);
  const imgs = page.locator('#detail-sheet img');
  await expect(imgs).toHaveCount(3);
  for (let i = 0; i < 3; i++) { await imgs.nth(i).scrollIntoViewIfNeeded(); await expect.poll(() => imgs.nth(i).evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true); }
  expect(await page.locator('main a[href^="http"]').count()).toBe(0);
  await expect(page.locator('.sc-evidence li').nth(0)).toContainText('15');
  await expect(page.locator('.sc-evidence li').nth(3)).toContainText('300');
});
