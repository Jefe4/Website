import { test, expect } from '@playwright/test';
import portfolio from '../data/portfolio-data.json';
import projects from '../data/projects.json';
import dash from '../data/skills-dashboard.json';

// New projects, 23 Dec 2026: Quotes, Podcasts, iOS Health app and System Check (40 -> 44 projects),
// Anchor and Human OS phone test sites, ashline back to Prototype.
type P = { name: string; field: string; status: string; plain: string; live: string | null; cover: string | null; page: string | null; skills: string[] };
const P = portfolio.projects as P[];
const by = (n: string) => P.find((p) => p.name === n)!;

const NEW = [
  ['Quotes', 'Games, sports and media', 'Working build', 'A local Mac app for collecting, browsing and revisiting quotes, with a daily quote, search, movie quote search and labels showing how well each quote is sourced, plus a phone web version, now called Resonance, with a swipe feed, video clips, pictures and Spanish.', 'https://quotes-preview.vercel.app'],
  ['Podcasts', 'Apps and tools', 'Working build', 'A local-first Mac app that shows podcast breakdowns as cards and opens each one with its key points, project takeaways, diagrams and video clips, plus a phone web version with 38 episodes, search by section, saved episodes, a notebook and Spanish.', 'https://podcasts-preview.vercel.app'],
  ['System Check', 'AI and machine learning', 'Early stage', 'A planned local tool that maps an AI setup and checks whether its context, memory and rules are current, tested and consistent.', null],
  ['iOS Health app', 'Apps and tools', 'Working build', null, null],
] as const;

test('data: the four new projects, Anchor and Human OS live links, ashline Prototype; 44 projects', async () => {
  expect(P).toHaveLength(42);
  expect(projects.projects).toHaveLength(42);
  const EXPECTED_COVER: Record<string, string | null> = { Quotes: 'resonance-quotes', Podcasts: 'podcasts', 'System Check': null, 'iOS Health app': null };
  for (const [name, field, status, plain, live] of NEW) {
    const p = by(name);
    expect([p.field, p.status, p.live, p.cover, p.page], name).toEqual([field, status, live, EXPECTED_COVER[name], null]);
    if (plain) expect(p.plain, name).toBe(plain);
    const q = projects.projects.find((x) => x.name === name)!;
    expect([q.status, q.plain], name).toEqual([p.status, p.plain]);
  }
  expect(by('System Check').skills).toEqual([]);
  expect(by('Anchor').live).toBe('https://anchor-preview.vercel.app');
  expect(by('Anchor').page).toBe('/work/anchor');
  expect(by('Anchor').status).toBe('Working build');
  expect(by('Human OS').live).toBe('https://human-os-preview.vercel.app');
  expect(by('Human OS').page).toBe('/work/human-os');
  expect(by('Human OS').status).toBe('Working build');
  expect(by('ashline').status).toBe('Prototype');
  expect(projects.projects.find((x) => x.name === 'ashline')!.status).toBe('Prototype');
  expect(dash.copy.seeAll).toBe('See all 42 projects');
});

test('home: See all 44 lists the new projects; Quotes, Anchor and Human OS link their phone test sites', async ({ page }) => {
  await page.goto('/');
  const see = page.locator('[data-sw-see]');
  await expect(see).toHaveText('See all 42 projects');
  await see.click();
  await expect(page.locator('#sw-all')).toBeVisible();
  for (const [name, , status] of NEW) {
    const card = page.locator('.sw-card[data-name="' + name + '"]');
    await expect(card, name).toBeVisible();
    await expect(card.locator('.sw-badge'), name).toHaveText(status);
  }
  for (const [name, live] of [['Quotes', 'https://quotes-preview.vercel.app'], ['Anchor', 'https://anchor-preview.vercel.app'], ['Human OS', 'https://human-os-preview.vercel.app'], ['Podcasts', 'https://podcasts-preview.vercel.app']] as const) {
    const card = page.locator('.sw-card[data-name="' + name + '"]');
    await expect(card.locator('a[href="' + live + '"]'), name).toHaveCount(1);
    await expect(card.locator('a[href="' + live + '"]'), name).toContainText('Open live');
  }
  for (const [name, page_] of [['Anchor', '/work/anchor/'], ['Human OS', '/work/human-os/']] as const) {
    await expect(page.locator('.sw-card[data-name="' + name + '"] a[href="' + page_ + '"]'), name).toHaveCount(1);
  }
  await expect(page.locator('.sw-card[data-name="Podcasts"] a[href="https://podcasts-preview.vercel.app"]')).toHaveCount(1);
  await expect(page.locator('.sw-card[data-name="ashline"] .sw-badge')).toHaveText('Prototype');
  await expect(page.locator('body')).not.toContainText('Podcasts test site');
});

test('/projects: the new projects render, with live links for Quotes, Anchor and Human OS', async ({ page }) => {
  await page.goto('/projects/');
  for (const [name, , status] of NEW) {
    const card = page.locator('article[data-project="' + name + '"]');
    await expect(card, name).toHaveCount(1);
    await expect(card, name).toContainText(status);
    await expect(card, name).toContainText(by(name).plain);
  }
  for (const [name, live] of [['Quotes', 'https://quotes-preview.vercel.app'], ['Anchor', 'https://anchor-preview.vercel.app'], ['Human OS', 'https://human-os-preview.vercel.app'], ['Podcasts', 'https://podcasts-preview.vercel.app']] as const) {
    await expect(page.locator('article[data-project="' + name + '"] a[href="' + live + '"]'), name).toHaveCount(1);
  }
  await expect(page.locator('article[data-project="ashline"]')).toContainText('Prototype');
});

test('control room: 44 units including the four new ones; ashline Prototype; live links on Quotes, Anchor and Human OS', async ({ page }) => {
  await page.goto('/control-room/');
  await expect(page.locator('h1')).toContainText('42 projects in one rack.');
  await expect(page.locator('button[aria-expanded]')).toHaveCount(42);
  for (const [name, , status] of NEW) {
    await expect(page.getByRole('button', { name: new RegExp('^U\\d+ ' + name + ' ' + status) }), name).toHaveCount(1);
  }
  await expect(page.getByRole('button', { name: /^U\d+ ashline Prototype/ })).toHaveCount(1);
  for (const live of ['https://quotes-preview.vercel.app', 'https://anchor-preview.vercel.app', 'https://human-os-preview.vercel.app', 'https://podcasts-preview.vercel.app']) {
    await expect(page.locator('a[href="' + live + '"]'), live).toHaveCount(1);
  }
});

test('skills dashboard: Quotes, Podcasts and iOS Health app are evidence on matching skills', async ({ page }) => {
  await page.goto('/');
  const skills = dash.groups.flatMap((g) => g.skills) as { id: string; where: string[]; evidence: { src: string }[] }[];
  const desktop = skills.find((s) => s.id === 'desktop')!;
  const offline = skills.find((s) => s.id === 'offline')!;
  for (const n of ['Quotes', 'Podcasts']) expect(desktop.evidence.map((e) => e.src)).toContain(n);
  for (const n of ['Podcasts', 'iOS Health app']) expect(offline.evidence.map((e) => e.src)).toContain(n);
  await expect(page.locator('#skill-desktop')).toContainText('Quotes');
  await expect(page.locator('#skill-offline')).toContainText('iOS Health app');
});
