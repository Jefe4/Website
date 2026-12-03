import { test, expect } from '@playwright/test';

// Addendum 9 item 2: small fixes found on the live site.
test('home: the PenTesting card shows the recorded terminal poster, not the old drawing', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('#p5');
  await expect(card.locator('img')).toHaveCount(1);
  await expect(card.locator('img')).toHaveAttribute('src', /pt-terminal-poster/);
  await expect(card.locator('svg[role="img"]')).toHaveCount(0);
  await expect(page.getByText('Illustration', { exact: true })).toHaveCount(0);
});

test('home contact row: the résumé link appears once', async ({ page }) => {
  await page.goto('/');
  const row = page.locator('#contact a[href="/Jeffrey-Gomez-resume.pdf"]');
  await expect(row).toHaveCount(1);
  await expect(row).toHaveText('Download résumé (PDF)');
});

test('/projects: the Swarm cover says "Sample scan" on the card and in its alt text', async ({ page }) => {
  await page.goto('/projects/');
  const card = page.locator('article[data-project="Swarm"]');
  await expect(card.locator('.sc-thumb-cap')).toHaveText('Sample scan');
  await expect(card.locator('img.sc-thumb')).toHaveAttribute('alt', /^Sample scan:/);
});

// Item 5: Ruta is removed everywhere; the project count is 36.
test('Ruta is gone from the data, the pages, the search list and the chat; Go is no longer a skill', async ({ page }) => {
  const portfolio = require('../data/portfolio-data.json') as { projects: { name: string; skills: string[] }[]; skills: { items: string[]; proof: string[]; group: string }[] };
  expect(portfolio.projects.some((p) => p.name === 'Ruta')).toBe(false);
  expect(portfolio.projects).toHaveLength(36);
  expect(JSON.stringify(require('../data/snippets.json'))).not.toMatch(/Ruta|paths\.go/);
  const langs = portfolio.skills.find((g) => g.group === 'Languages')!;
  expect(langs.items).not.toContain('Go');
  expect(langs.proof).toEqual(['Bitácora', 'Mission Control', 'Llave']);
  for (const route of ['/', '/projects/', '/control-room/', '/board/', '/zoom/', '/story/', '/es/', '/one-page/']) {
    await page.goto(route);
    expect((await page.locator('body').innerText()), route).not.toMatch(/\bRuta\b/);
  }
  await page.goto('/projects/');
  await expect(page.locator('article[data-project="Ruta"]')).toHaveCount(0);
  await page.goto('/story/');
  await expect(page.getByText('Bitácora, Llave and Puerta')).toBeVisible();
});

// Item 3: Drone page.
test.describe('/work/drone', () => {
  test('page: reason, evidence strip, clip, simulator sheet; every picture is labelled Simulation', async ({ page }) => {
    await page.goto('/work/drone/');
    await expect(page.getByRole('heading', { name: 'Why I am building it' })).toBeVisible();
    await expect(page.getByText('I want to work on autonomous drones.')).toBeVisible();
    const strip = page.getByRole('region', { name: /Drone simulation results/ }).or(page.locator('[aria-label*="Drone simulation results"]'));
    for (const t of ['100%', '82%', '32%', '4%']) await expect(strip.first()).toContainText(t);
    await expect(page.getByRole('heading', { name: 'From the simulator' })).toBeVisible();
    const items = page.locator('#sheet button, #sheet a').filter({ has: page.locator('img') });
    await expect(items).toHaveCount(7);
    const imgs = page.locator('#sheet img');
    for (let i = 0; i < 7; i++) await expect(imgs.nth(i)).toHaveAttribute('alt', /^Simulation:/);
    await expect(page.locator('#sheet')).toContainText('Simulation ·');
    await expect(page.locator('#clips video')).toHaveCount(0); // nothing loads or plays until Play
    await expect(page.locator('#clips img').first()).toBeVisible();
    await page.locator('#clips').getByRole('button', { name: 'Play', exact: true }).click();
    await expect(page.locator('#clips video')).toHaveCount(1);
  });
  test('features appear once: planned items only under "What is not done"', async ({ page }) => {
    const d = (require('../data/portfolio-data.json') as { projects: { name: string; features: { text?: string; name?: string; state: string }[] }[] }).projects.find((p) => p.name === 'Drone')!;
    expect(d.features.length).toBeGreaterThan(0);
    await page.goto('/work/drone/');
    const body = await page.locator('main').innerText();
    const [works, rest] = body.split('What is not done');
    expect(works).toContain('What works so far');
    expect(rest).toBeTruthy();
    for (const f of d.features.filter((x) => x.state === 'planned')) {
      const label = (f.text || f.name) as string;
      expect(works.includes(label), label).toBe(false);
      expect(rest.includes(label), label).toBe(true);
    }
    for (const f of d.features.filter((x) => x.state !== 'planned')) {
      const label = (f.text || f.name) as string;
      expect(rest.includes(label), label).toBe(false);
    }
  });
  test('no outside requests on load', async ({ page }) => {
    const out: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1') && !r.url().startsWith('http://localhost') && !r.url().startsWith('data:')) out.push(r.url()); });
    await page.goto('/work/drone/');
    await page.waitForLoadState('networkidle');
    expect(out).toEqual([]);
  });
});

// Item 6: Radar page.
test.describe('/work/radar', () => {
  test('flow of five boxes with state, what it caught (with sources), real run, six planned ideas', async ({ page }) => {
    await page.goto('/work/radar/');
    await expect(page.getByRole('heading', { name: 'How it works' })).toBeVisible();
    const boxes = page.locator('#how .sc-how-box');
    await expect(boxes).toHaveCount(5);
    for (const [i, t] of ['Sources', 'Snapshot', 'What changed', 'Tip', 'Route'].entries()) await expect(boxes.nth(i)).toContainText(t);
    await expect(boxes.nth(0)).toContainText('done');
    await expect(boxes.nth(3)).toContainText('in progress');
    await boxes.nth(3).click();
    await expect(boxes.nth(3)).toHaveAttribute('aria-expanded', 'true');
    const caught = page.locator('#caught .rd-item');
    await expect(caught).toHaveCount(3);
    for (let i = 0; i < 3; i++) await expect(caught.nth(i).locator('a[href^="https://"]')).toHaveCount(1);
    await expect(page.locator('#caught')).toContainText('27 October 2026');
    await expect(page.locator('#replay')).toContainText('python3 watch.py --diff');
    const ideas = page.locator('#next .rd-item');
    await expect(ideas).toHaveCount(6);
    await expect(page.locator('#next .rd-tag')).toHaveCount(6);
    for (const n of ['OSV-Scanner', 'dependency-watch', 'Electron release-status', 'npm-security-mcp', 'Release Alert', 'last30days-skill']) await expect(page.locator('#next').getByRole('link', { name: n })).toBeVisible();
  });
  test('/projects card has the terminal cover; no outside requests on load', async ({ page }) => {
    await page.goto('/projects/');
    const card = page.locator('article[data-project="Radar"]');
    await expect(card.locator('img.sc-thumb')).toHaveAttribute('src', /radar-delta-640/);
    await expect(card.getByRole('link', { name: /Project page/ })).toHaveAttribute('href', /\/work\/radar\/?$/);
    const out: string[] = [];
    page.on('request', (r) => { if (!/^(http:\/\/(127\.0\.0\.1|localhost)|data:)/.test(r.url())) out.push(r.url()); });
    await page.goto('/work/radar/');
    await page.waitForLoadState('networkidle');
    expect(out).toEqual([]);
  });
});

// Item 4: Gamecast page.
test.describe('/work/gamecast', () => {
  test('page: evidence strip, five real screenshots, no odds, no Slate beyond the one allowed line', async ({ page }) => {
    await page.goto('/work/gamecast/');
    await expect(page.locator('[aria-label*="Gamecast in numbers"]').first()).toContainText('810');
    await expect(page.getByRole('heading', { name: 'Gamecast in pictures' })).toBeVisible();
    await expect(page.locator('#sheet img')).toHaveCount(5);
    const body = (await page.locator('main').innerText());
    expect(body).toContain('The hosted version is called Slate');
    expect(body.match(/slate/gi)?.length).toBe(1);
    expect(body).not.toMatch(/kalshi|odds|betting|sportsbook|polymarket|wager|market price/i);
    expect(body).not.toMatch(/slatescore|collaborat/i);
    for (const a of await page.locator('main a[href^="http"]').all()) throw new Error('unexpected outside link: ' + (await a.getAttribute('href')));
    const alts = await page.locator('main img').evaluateAll((els) => els.map((e) => e.getAttribute('alt') || ''));
    for (const a of alts) expect(a).not.toMatch(/kalshi|odds|bet|sportsbook/i);
  });
  test('home: "More projects" has Gamecast in place of Decompiler Desk', async ({ page }) => {
    await page.goto('/');
    const more = page.locator('#more');
    await expect(more).toContainText('Gamecast');
    await expect(more).not.toContainText('Decompiler Desk');
  });
  test('/projects: Gamecast card has the 3D cover and a project page link', async ({ page }) => {
    await page.goto('/projects/');
    const card = page.locator('article[data-project="Gamecast"]');
    await expect(card.locator('img.sc-thumb')).toHaveAttribute('src', /gamecast-3d-640/);
    await expect(card.getByRole('link', { name: /Project page/ })).toHaveAttribute('href', /\/work\/gamecast\/?$/);
    await expect(card).not.toContainText(/odds|kalshi|betting/i);
  });
});
