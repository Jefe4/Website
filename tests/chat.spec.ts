import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { CASES, DEFERRED } from './chat-cases';
import portfolio from '../data/portfolio-data.json';
import chatData from '../data/chat-data.json';

const HANDOFF_ENGINE_SHA = '45f0a476e92e36e15fe3022302a1f53be18e78d5a9cf952455b96da74acdf92b';

// ---- the engine and its data (no browser) ----
test('the chat engine is the handoff file, unchanged', () => {
  expect(createHash('sha256').update(readFileSync('lib/chat-engine.js')).digest('hex')).toBe(HANDOFF_ENGINE_SHA);
});

test('the projects part of the chat data is generated from portfolio-data.json', () => {
  const keep = ['name', 'aliases', 'field', 'status', 'plain', 'tech', 'skills', 'features', 'page', 'live', 'stage'];
  const chatAliases = JSON.parse(readFileSync('data/chat-aliases.json', 'utf8')) as Record<string, string[]>;
  const want = portfolio.projects.map((p) => Object.fromEntries(keep.map((k) => [k, k === 'aliases' && chatAliases[p.name] ? chatAliases[p.name] : (p as Record<string, unknown>)[k] ?? null])));
  expect(chatData.projects).toEqual(want);
  expect(chatData.projects).toHaveLength(42);
  expect(existsSync('scripts/build-chat-data.mjs')).toBe(true);
});

test('the chat data names no removed project and nothing about trading', () => {
  expect(JSON.stringify(chatData).toLowerCase()).not.toMatch(/trading|kalshi|polymarket|alpaca|gym app|income plan|strategy graph|jeffgomez(?!4010@gmail\.com)|\/users\/|ruta/);
});

test.describe('the 79 engine cases from the design handoff v3', () => {
  type Ans = { kind: string; id?: string; text: string; follow?: string[]; ctx?: Record<string, string> };
  const E = require('../lib/chat-engine.js') as { ask: (d: unknown, q: string, ctx?: unknown) => Ans };
  test('there are 79 and every one passes (deferred ones wait for their item)', () => {
    expect(CASES).toHaveLength(79);
    const bad: string[] = [];
    for (const [q, kind, id] of CASES) {
      if (q in DEFERRED) continue;
      const r = E.ask(chatData, q);
      if (r.kind !== kind || (id && r.id !== id)) bad.push(`${q} -> ${r.kind} ${r.id ?? ''} (want ${kind} ${id ?? ''})`);
    }
    expect(bad).toEqual([]);
  });
  test('all 30 menu prompts and every starter give a real answer; no suggested follow-up dead-ends', () => {
    const menu = (chatData as unknown as { menu: { group: string; prompts: string[] }[]; starters: string[] }).menu;
    expect(menu).toHaveLength(6);
    expect(menu.reduce((n, m) => n + m.prompts.length, 0)).toBe(30);
    const bad: string[] = [];
    for (const m of menu) for (const p of m.prompts) { const r = E.ask(chatData, p); if (r.kind === 'none' || r.kind === 'empty') bad.push('menu: ' + p); }
    for (const p of (chatData as unknown as { starters: string[] }).starters) if (E.ask(chatData, p).kind === 'none') bad.push('starter: ' + p);
    const seen = new Set<string>();
    for (const [q] of CASES) {
      if (q in DEFERRED) continue;
      for (const f of E.ask(chatData, q).follow ?? []) {
        if (seen.has(f)) continue;
        seen.add(f);
        if (E.ask(chatData, f).kind === 'none') bad.push(`follow-up: ${f} (from ${q})`);
      }
    }
    expect(bad).toEqual([]);
  });
  test('follow-ups keep context: tell me more, what is its status, more; nothing without context', () => {
    const r = E.ask(chatData, 'Tell me about Dog Watchdog');
    const r2 = E.ask(chatData, 'tell me more', r.ctx);
    expect(r2.kind).toBe('project');
    expect(r2.text).toMatch(/under the hood/);
    const r3 = E.ask(chatData, 'what is its status?', r2.ctx);
    expect(r3.kind).toBe('project');
    expect(r3.text).toMatch(/marked In progress/);
    expect(E.ask(chatData, 'more', r3.ctx).kind).toBe('project');
    expect(E.ask(chatData, 'tell me more', {}).kind).toBe('none');
  });
});


// ---- the page ----
const section = (page: Page) => page.locator('#ask');
const log = (root: ReturnType<Page['locator']>) => root.getByRole('log', { name: 'Conversation' });

test('home: the Ask section opens on the chat; a second tab keeps the evidence matcher', async ({ page }) => {
  await page.goto('/?design=liquid'); // Standard r3: the Ask section is on Liquid's home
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
  await page.goto('/?design=liquid'); // Standard r3: the Ask section is on Liquid's home
  const a = section(page);
  const field = a.getByLabel('Your question', { exact: true });
  await expect(field).toHaveAttribute('maxlength', '200');
  await expect(a.getByRole('group', { name: 'Suggested questions' }).getByRole('button')).toHaveCount(4);
  await expect(a.getByRole('group', { name: 'Suggested questions' }).getByRole('button').first()).toHaveText('What has he built?');
  await field.fill('x'.repeat(260));
  expect((await field.inputValue()).length).toBe(200);
  await field.fill('When can he start?');
  await a.getByRole('button', { name: 'Ask', exact: true }).click();
  await expect(log(a)).toContainText('I can start within a few weeks, or sooner.');
  await expect(log(a).getByRole('link', { name: 'Email Jeffrey →' })).toHaveAttribute('href', /^mailto:/);
  await expect(field).toHaveValue('');
  // a project answer links to its page, with a trailing slash like the rest of the site
  await field.fill('Tell me about Watchtower');
  await field.press('Enter');
  await expect(log(a).getByRole('link', { name: 'Watchtower page →' })).toHaveAttribute('href', '/work/watchtower/');
  // suggestions follow the answer
  await expect(a.getByRole('group', { name: 'Suggested questions' }).getByRole('button').first()).toHaveText('How is Watchtower built?');
  await a.getByRole('group', { name: 'Suggested questions' }).getByRole('button').first().click();
  await expect(log(a)).toContainText('Watchtower, under the hood');
  // no written answer: it says so and points to Jeffrey
  await field.fill('What is his favorite pizza?');
  await field.press('Enter');
  await expect(log(a)).toContainText('I do not have a written answer for that yet.');
  await expect(log(a).getByRole('link', { name: 'Email Jeffrey →' }).last()).toBeVisible();
  expect(await log(a).evaluate((el) => el.getAttribute('aria-live'))).toBe('polite');
});

test('chat: skill answers link to the filter on /projects, and the link works', async ({ page }) => {
  await page.goto('/?design=liquid'); // Standard r3: the Ask section is on Liquid's home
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
  await page.goto('/?design=liquid'); // Standard r3: the Ask section is on Liquid's home
  await page.waitForLoadState('networkidle');
  // r2: the space home loads its globe script after the page has loaded; wait for it, so its own files are not counted as the chat's.
  await page.waitForSelector('[data-sh-root][data-ready], .ge.ge-on'); // globe home (15 Dec 2026): wait for the globe instead
  await page.waitForLoadState('networkidle');
  const requests: string[] = [];
  page.on('request', (r) => { if (!/^https:\/\/watchtower-web-rust\.vercel\.app\/api\/(feed|status|breaches)\.json/.test(r.url())) requests.push(`${r.method()} ${r.url()}`); }); // globe home reads Watchtower's public feeds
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
  await expect(log(dlg)).toContainText('There are 42 projects on this site');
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
  await page.goto('/?design=liquid'); // Standard r3: the Ask section is on Liquid's home
  await expect(page.locator('.ch-fab')).toBeHidden();
  await page.setViewportSize({ width: 390, height: 800 });
  await expect(page.locator('.ch-fab')).toBeVisible();
});

test('the ⌘K box has an "Ask a question" action that opens the chat dialog', async ({ page }) => {
  await page.goto('/story/');
  await page.waitForLoadState('networkidle');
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
    await page.goto('/?design=liquid'); // Standard r3: the Ask section is on Liquid's home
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

test('"Things you can ask": beside the chat at 1440, under it at 390; six topics, aria-pressed, clicking asks', async ({ browser }) => {
  for (const [w, beside] of [[1440, true], [390, false]] as const) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.goto('/?design=liquid'); // Standard r3: the Ask section is on Liquid's home
    const a = page.locator('#ask');
    const menu = a.getByRole('complementary');
    await expect(menu.getByRole('heading', { name: 'Things you can ask' })).toBeVisible();
    const topics = menu.getByRole('group', { name: 'Topics' }).getByRole('button');
    await expect(topics).toHaveCount(6);
    await expect(topics.first()).toHaveAttribute('aria-pressed', 'true');
    await topics.nth(2).click();
    await expect(topics.nth(2)).toHaveAttribute('aria-pressed', 'true');
    await expect(topics.first()).toHaveAttribute('aria-pressed', 'false');
    const cb = (await a.locator('.ch-chat').boundingBox())!;
    const mb = (await menu.boundingBox())!;
    if (beside) expect(mb.x).toBeGreaterThan(cb.x + cb.width - 2); else expect(mb.y).toBeGreaterThan(cb.y + cb.height - 2);
    await menu.getByRole('button', { name: 'Which projects are live?' }).click();
    await expect(log(a)).toContainText('are marked Live');
    await a.getByLabel('Your question', { exact: true }).fill('tell me about the drone');
    await page.keyboard.press('Enter');
    await a.getByLabel('Your question', { exact: true }).fill('tell me more');
    await page.keyboard.press('Enter');
    await expect(log(a)).toContainText('under the hood');
    await expect(a.getByPlaceholder('Try: projects, skills, embedded, or a project name')).toBeVisible();
    await page.close();
  }
});

test('the floating button: the dialog keeps the panel collapsed behind "Things you can ask"', async ({ page }) => {
  await page.goto('/story/');
  await page.getByRole('button', { name: 'Ask about Jeffrey' }).click();
  const d = page.getByRole('dialog');
  const toggle = d.getByRole('button', { name: 'Things you can ask' });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(d.getByRole('button', { name: 'Who is Jeffrey?' })).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await d.getByRole('button', { name: 'Who is Jeffrey?' }).click();
  await expect(d.getByRole('log')).toContainText('Jeffrey');
});

test('one-word questions work in the page: "projects" gets the overview, not a dead end', async ({ page }) => {
  await page.goto('/?design=liquid'); // Standard r3: the Ask section is on Liquid's home
  const a = page.locator('#ask');
  await a.getByLabel('Your question', { exact: true }).fill('projects');
  await page.keyboard.press('Enter');
  await expect(log(a)).toContainText('There are 42 projects on this site');
  await expect(log(a)).not.toContainText('I do not have a written answer');
});
