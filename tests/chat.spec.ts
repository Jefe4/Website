import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { CASES } from './chat-cases';
import portfolio from '../data/portfolio-data.json';
import chatData from '../data/chat-data.json';

const HANDOFF_ENGINE_SHA = 'ce19be9ec0b9b95a75c4c0bfd4f79c0cb24faf56f14ae4ce4f4d0c38b9a68e77';

// ---- the engine and its data (no browser) ----
test('the chat engine is the handoff file, unchanged', () => {
  expect(createHash('sha256').update(readFileSync('lib/chat-engine.js')).digest('hex')).toBe(HANDOFF_ENGINE_SHA);
});

test('the projects part of the chat data is generated from portfolio-data.json', () => {
  const keep = ['name', 'aliases', 'field', 'status', 'plain', 'tech', 'skills', 'features', 'page', 'live', 'stage'];
  const want = portfolio.projects.map((p) => Object.fromEntries(keep.map((k) => [k, (p as Record<string, unknown>)[k] ?? null])));
  expect(chatData.projects).toEqual(want);
  expect(chatData.projects).toHaveLength(37);
  expect(existsSync('scripts/build-chat-data.mjs')).toBe(true);
});

test('the chat data names no removed project and nothing about trading', () => {
  expect(JSON.stringify(chatData).toLowerCase()).not.toMatch(/trading|kalshi|polymarket|alpaca|gym app|income plan|strategy graph|jeffgomez|\/users\//);
});

test.describe('the 44 engine cases from the design handoff', () => {
  const E = require('../lib/chat-engine.js') as { ask: (d: unknown, q: string) => { kind: string; id?: string; text: string } };
  test('there are 44 and every one passes', () => {
    expect(CASES).toHaveLength(44);
    const bad: string[] = [];
    for (const [q, kind, id] of CASES) {
      const r = E.ask(chatData, q);
      if (r.kind !== kind || (id && r.id !== id)) bad.push(`${q} -> ${r.kind} ${r.id ?? ''} (want ${kind} ${id ?? ''})`);
    }
    expect(bad).toEqual([]);
  });
});

// ---- the page ----
const section = (page: Page) => page.locator('#ask');
const log = (root: ReturnType<Page['locator']>) => root.getByRole('log', { name: 'Conversation' });

test('home: the Ask section opens on the chat; a second tab keeps the evidence matcher', async ({ page }) => {
  await page.goto('/');
  const a = section(page);
  await expect(a.getByRole('tab', { name: 'Ask a question' })).toHaveAttribute('aria-selected', 'true');
  await expect(a.getByRole('tab', { name: 'Match a job description' })).toHaveAttribute('aria-selected', 'false');
  await expect(log(a)).toContainText("Hello. Ask me about Jeffrey's projects, skills, experience or availability.");
  await expect(a.getByText('Not an AI model. Nothing you type leaves your browser. If there is no written answer, it says so and points you to Jeffrey.')).toBeVisible();
  await expect(a.getByRole('button', { name: 'Try a sample job: AI engineer' })).toBeHidden();
  await a.getByRole('tab', { name: 'Match a job description' }).click();
  await expect(a.getByRole('button', { name: 'Try a sample job: AI engineer' })).toBeVisible();
  await expect(log(a)).toBeHidden();
  // arrow keys move between the tabs
  await a.getByRole('tab', { name: 'Match a job description' }).focus();
  await page.keyboard.press('ArrowLeft');
  await expect(a.getByRole('tab', { name: 'Ask a question' })).toBeFocused();
  await expect(a.getByRole('tab', { name: 'Ask a question' })).toHaveAttribute('aria-selected', 'true');
});

test('chat: asking shows the answer with its links, suggestions change, the field takes 200 characters', async ({ page }) => {
  await page.goto('/');
  const a = section(page);
  const field = a.getByLabel('Your question', { exact: true });
  await expect(field).toHaveAttribute('maxlength', '200');
  await expect(a.getByRole('group', { name: 'Suggested questions' }).getByRole('button')).toHaveCount(4);
  await expect(a.getByRole('group', { name: 'Suggested questions' }).getByRole('button').first()).toHaveText('What is he looking for?');
  await field.fill('x'.repeat(260));
  expect((await field.inputValue()).length).toBe(200);
  await field.fill('When can he start?');
  await a.getByRole('button', { name: 'Ask', exact: true }).click();
  await expect(log(a)).toContainText('He can start within a few weeks.');
  await expect(log(a).getByRole('link', { name: 'Email Jeffrey →' })).toHaveAttribute('href', /^mailto:/);
  await expect(field).toHaveValue('');
  // a project answer links to its page, with a trailing slash like the rest of the site
  await field.fill('Tell me about Watchtower');
  await field.press('Enter');
  await expect(log(a).getByRole('link', { name: 'Watchtower page →' })).toHaveAttribute('href', '/work/watchtower/');
  // suggestions follow the answer
  await expect(a.getByRole('group', { name: 'Suggested questions' }).getByRole('button').first()).toHaveText('What is the status of Watchtower?');
  await a.getByRole('group', { name: 'Suggested questions' }).getByRole('button').first().click();
  await expect(log(a)).toContainText('Watchtower is marked');
  // no written answer: it says so and points to Jeffrey
  await field.fill('What is his favorite pizza?');
  await field.press('Enter');
  await expect(log(a)).toContainText('I do not have a written answer for that.');
  await expect(log(a).getByRole('link', { name: 'Email Jeffrey →' }).last()).toBeVisible();
  expect(await log(a).evaluate((el) => el.getAttribute('aria-live'))).toBe('polite');
});

test('chat: skill answers link to the filter on /projects, and the link works', async ({ page }) => {
  await page.goto('/');
  const a = section(page);
  await a.getByLabel('Your question', { exact: true }).fill('Where has he used Python?');
  await a.getByLabel('Your question', { exact: true }).press('Enter');
  const link = log(a).getByRole('link', { name: 'Projects using Python →' });
  await expect(link).toHaveAttribute('href', '/projects/?skill=Python');
  await link.click();
  await expect(page).toHaveURL(/\/projects\/\?skill=Python$/);
  await expect(page.getByRole('group', { name: 'Skill' }).getByRole('button', { name: /^Python/ })).toHaveAttribute('aria-pressed', 'true');
});

test('chat: no network request, nothing stored', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const requests: string[] = [];
  page.on('request', (r) => requests.push(`${r.method()} ${r.url()}`));
  const a = section(page);
  await a.getByLabel('Your question', { exact: true }).fill('Does he know Rust?');
  await a.getByLabel('Your question', { exact: true }).press('Enter');
  await a.getByRole('group', { name: 'Suggested questions' }).getByRole('button').first().click();
  await page.waitForTimeout(500);
  expect(requests.filter((r) => !/\/assets\//.test(r))).toEqual([]);
  const stored = await page.evaluate(() => JSON.stringify({ l: { ...localStorage }, s: { ...sessionStorage }, c: document.cookie }));
  expect(stored).not.toMatch(/Rust/);
});

// ---- the floating button and its dialog ----
test('a floating button opens the same chat in a dialog: focus in, trapped, Escape closes, focus returns', async ({ page }) => {
  await page.goto('/projects/');
  const fab = page.getByRole('button', { name: 'Ask about Jeffrey' });
  await expect(fab).toBeVisible();
  const box = await fab.boundingBox();
  const vp = page.viewportSize()!;
  expect(box!.x + box!.width).toBeGreaterThan(vp.width - 40);
  expect(box!.y + box!.height).toBeGreaterThan(vp.height - 40);
  await fab.click();
  const dlg = page.getByRole('dialog', { name: 'Ask about Jeffrey' });
  await expect(dlg).toBeVisible();
  // A modal dialog makes the page behind it inert: focus can only be in the dialog (or, when it wraps past the last control, in the browser itself, which reads as <body>).
  const inside = () => page.evaluate(() => !!document.activeElement?.closest('dialog.ch-dialog') || document.activeElement === document.body);
  expect(await page.evaluate(() => !!document.activeElement?.closest('dialog.ch-dialog'))).toBe(true);
  for (let i = 0; i < 14; i++) { await page.keyboard.press('Tab'); expect(await inside(), `tab ${i}`).toBe(true); }
  for (let i = 0; i < 14; i++) { await page.keyboard.press('Shift+Tab'); expect(await inside(), `shift-tab ${i}`).toBe(true); }
  await dlg.getByLabel('Your question', { exact: true }).fill('How many projects are there?');
  await dlg.getByLabel('Your question', { exact: true }).press('Enter');
  await expect(log(dlg)).toContainText('There are 37 projects on this site');
  await page.keyboard.press('Escape');
  await expect(dlg).toBeHidden();
  await expect(fab).toBeFocused();
  // the Close button works too
  await fab.click();
  await dlg.getByRole('button', { name: 'Close' }).click();
  await expect(dlg).toBeHidden();
  await expect(fab).toBeFocused();
});

test('the floating button is on every page except /es and the print sheet', async ({ page }) => {
  for (const route of ['/', '/projects/', '/board/', '/zoom/', '/control-room/', '/story/', '/how-i-work/', '/work/novum/', '/work/commute/']) {
    await page.goto(route);
    await expect(page.getByRole('button', { name: 'Ask about Jeffrey' }), route).toHaveCount(1);
  }
  for (const route of ['/es/', '/one-page/']) {
    await page.goto(route);
    await expect(page.getByRole('button', { name: 'Ask about Jeffrey' }), route).toHaveCount(0);
  }
});

test('the floating button is hidden under 360 px wide', async ({ page }) => {
  await page.setViewportSize({ width: 340, height: 700 });
  await page.goto('/');
  await expect(page.locator('.ch-fab')).toBeHidden();
  await page.setViewportSize({ width: 390, height: 800 });
  await expect(page.locator('.ch-fab')).toBeVisible();
});

test('the ⌘K box has an "Ask a question" action that opens the chat dialog', async ({ page }) => {
  await page.goto('/story/');
  await page.keyboard.press('Control+k');
  await page.getByRole('combobox', { name: 'Search projects, pages and actions' }).fill('ask a question');
  await page.keyboard.press('Enter');
  const dlg = page.getByRole('dialog', { name: 'Ask about Jeffrey' });
  await expect(dlg).toBeVisible();
  await expect(dlg.getByLabel('Your question', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dlg).toBeHidden();
});

// axe: the chat panel with an answer, and the dialog, in both themes and widths
for (const { width, theme } of [{ width: 1440, theme: 'light' }, { width: 390, theme: 'light' }, { width: 1440, theme: 'dark' }, { width: 390, theme: 'dark' }] as const) {
  test(`axe: chat panel and dialog @${width} ${theme}: no serious or critical issues`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const a = section(page);
    await a.getByLabel('Your question', { exact: true }).fill('Tell me about Dog Watchdog');
    await a.getByLabel('Your question', { exact: true }).press('Enter');
    await expect(log(a)).toContainText('Dog Watchdog');
    const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
    const bad = (r: { violations: { impact?: string | null; id: string; nodes: { target: unknown[] }[] }[] }) =>
      r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.impact} ${v.id}: ${v.nodes.length} e.g. ${v.nodes[0]?.target.join(' ')}`);
    expect(bad(await new AxeBuilder({ page }).include('#ask').withTags(tags).analyze())).toEqual([]);
    await page.getByRole('button', { name: 'Ask about Jeffrey' }).click();
    const dlg = page.getByRole('dialog', { name: 'Ask about Jeffrey' });
    await expect(dlg).toBeVisible();
    expect(bad(await new AxeBuilder({ page }).include('dialog.ch-dialog').withTags(tags).analyze())).toEqual([]);
  });
}
