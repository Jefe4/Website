import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { RESUME_PATH } from './routes';

// RES-12 batch 1: Swarm, Automation, Novum, Commute and Watchtower refreshed; the résumé gym title uses "and".
const PAGES = ['/work/swarm/', '/work/automation/', '/work/novum/', '/work/commute/', '/work/watchtower/', '/work/anchor/', '/work/human-os/', '/work/grid-down/', '/work/gym-master-pro/', '/work/mission-control/', '/work/supply/', '/work/decompiler-desk/', '/work/dog-watchdog/', '/work/drone/', '/work/gamecast/', '/work/pentesting/', '/work/perspective/', '/work/publish-kit/', '/work/iron-brief/', '/work/board-lab/', '/work/cell-explorer/'];

for (const route of PAGES) {
  test(`${route}: loads, same-origin only, no stray paths, no source link`, async ({ page }) => {
    const foreign: string[] = [];
    page.on('request', (r) => { const u = new URL(r.url()); if (!['127.0.0.1', 'localhost'].includes(u.hostname) && u.protocol.startsWith('http')) foreign.push(r.url()); });
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    const t = await page.locator('main').innerText();
    expect(t).not.toMatch(/trashclute|Jeffreys-MacBook|\/Users\/|\/workspace\/|github\.com/i);
    await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0);
    await page.waitForLoadState('networkidle');
    expect(foreign).toEqual([]);
  });
}

test('rows open on select on the refreshed case studies', async ({ page }) => {
  for (const route of ['/work/novum/', '/work/commute/', '/work/watchtower/', '/work/mission-control/', '/work/anchor/', '/work/radar/', '/work/drone/', '/work/dog-watchdog/', '/work/supply/', '/work/decompiler-desk/', '/work/gamecast/', '/work/pentesting/', '/work/perspective/', '/work/publish-kit/', '/work/iron-brief/']) {
    await page.goto(route);
    const first = page.locator('details.rf-item').first();
    await first.scrollIntoViewIfNeeded();
    await expect(first).not.toHaveAttribute('open', '');
    await first.locator('summary').click();
    await expect(first).toHaveAttribute('open', '');
    await expect(first.locator('.rf-body')).toBeVisible();
  }
});

test('Swarm: sample-scan pictures load, numbers and wording are the checked ones', async ({ page }) => {
  await page.goto('/work/swarm/');
  const main = page.locator('main');
  await expect(main).toContainText('39 behaviour and health rules');
  await expect(main).toContainText('185 + 18');
  await expect(main).toContainText('Sample scans, not my Mac');
  await expect(main).toContainText('Nothing is ever deleted');
  const imgs = page.locator('#sheet img');
  await expect(imgs).toHaveCount(2);
  for (let i = 0; i < 2; i++) { await imgs.nth(i).scrollIntoViewIfNeeded(); await expect.poll(() => imgs.nth(i).evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true); }
});

test('Automation: states the unit counts with their date and that nothing posts', async ({ page }) => {
  await page.goto('/work/automation/');
  const main = page.locator('main');
  await expect(main).toContainText('as of 24 October 2026');
  await expect(main).toContainText('I approve and post by hand');
});

test('/projects: Swarm and Automation link to their pages, tech line no longer has the quarantine path', async ({ page }) => {
  await page.goto('/projects/');
  await page.getByRole('button', { name: 'Details', exact: true }).click();
  for (const [name, href] of [['Swarm', '/work/swarm/'], ['Automation', '/work/automation/'], ['Anchor', '/work/anchor/'], ['Human OS', '/work/human-os/'], ['Grid Down', '/work/grid-down/'], ['Gym Master Pro', '/work/gym-master-pro/'], ['Supply', '/work/supply/'], ['Decompiler Desk', '/work/decompiler-desk/'], ['Radar', '/work/radar/'], ['Drone', '/work/drone/'], ['Dog Watchdog', '/work/dog-watchdog/']]) {
    await expect(page.locator(`article[data-project="${name}"] a[href="${href}"]`).first()).toBeVisible();
  }
  expect(await page.locator('body').innerText()).not.toMatch(/trashclute/);
});

test('résumé: gym title says "and" like the site, file is the pinned one', async ({ request }) => {
  const r = await request.get(RESUME_PATH);
  expect(r.status()).toBe(200);
  const body = Buffer.from(await r.body());
  expect(createHash('sha256').update(body).digest('hex')).toBe(createHash('sha256').update(readFileSync('public/Jeffrey-Gomez-resume.pdf')).digest('hex'));
});

test('batch 2 pages: Anchor and Human OS stay text only; Gym Master Pro says its machines are examples; Novum no longer says "training local AI models"', async ({ page }) => {
  for (const r of ['/work/anchor/', '/work/human-os/']) {
    await page.goto(r);
    await expect(page.locator('main img')).toHaveCount(0);
    await expect(page.locator('main')).toContainText('Educational only');
  }
  await page.goto('/work/gym-master-pro/');
  await expect(page.locator('main')).toContainText('examples, not the gym');
  await page.goto('/work/grid-down/');
  await expect(page.locator('main')).toContainText('195');
  await page.goto('/work/novum/');
  const t = await page.locator('main').innerText();
  expect(t).not.toMatch(/training local AI models/);
  expect(t).toContain('coding harness');
  expect(t).toContain('task queue for helper bots');
});

test('batch 3: Radar, Drone, Dog Watchdog, Supply and Decompiler Desk carry their checked facts', async ({ page }) => {
  const foreign: string[] = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (!['127.0.0.1', 'localhost'].includes(u.hostname) && u.protocol.startsWith('http')) foreign.push(r.url()); });
  await page.goto('/work/radar/');
  let m = page.locator('main');
  await expect(m).toContainText('Read-only on purpose');
  await expect(m).toContainText('10 outside sources');
  expect(await m.innerText()).not.toMatch(/FMHY|piracy/i);
  await page.goto('/work/drone/');
  m = page.locator('main');
  await expect(m).toContainText('Simulation only');
  await expect(m).toContainText('1.5 million steps');
  await page.goto('/work/dog-watchdog/');
  m = page.locator('main');
  await expect(m).toContainText('Always supervised');
  await expect(m).toContainText('No board has been built');
  await page.goto('/work/supply/');
  m = page.locator('main');
  await expect(m).toContainText('Measure, never guess');
  await expect(m).toContainText('166');
  await expect(m.locator('img')).toHaveCount(0);
  await page.goto('/work/decompiler-desk/');
  m = page.locator('main');
  await expect(m).toContainText('Only for software I own');
  await expect(m).toContainText('139');
  const imgs = page.locator('#sheet img');
  await expect(imgs).toHaveCount(3);
  for (let i = 0; i < 3; i++) { await imgs.nth(i).scrollIntoViewIfNeeded(); await expect.poll(() => imgs.nth(i).evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true); }
  await page.waitForLoadState('networkidle');
  expect(foreign).toEqual([]);
});

test('batch 4: Gamecast, PenTesting and Perspective carry their checked facts and nothing off-limits', async ({ page }) => {
  await page.goto('/work/gamecast/');
  let m = page.locator('main');
  await expect(m).toContainText('Real data, honestly labelled');
  await expect(m).toContainText('About 810 automated checks');
  await expect(m).toContainText('72 more places on the globe');
  expect(await m.innerText()).not.toMatch(/betting|odds|wager|kalshi|sportsbook|polymarket|prediction market/i);
  await page.goto('/work/pentesting/');
  m = page.locator('main');
  await expect(m).toContainText('How the guardrails work');
  await expect(m).toContainText('105');
  await expect(m).toContainText('reports problems. It does not exploit them');
  expect(await m.innerText()).not.toMatch(/\b(?:exploit chain|payload|shellcode|metasploit|sqlmap|nmap)\b/i);
  const rf = (await page.locator('.rf-item').allTextContents()).join(' ');
  expect(rf.length).toBeGreaterThan(500);
  expect(rf).not.toMatch(/https?:\/\/|\b\d{1,3}(?:\.\d{1,3}){3}\b|\.(?:com|net|org|io)\b/i);
  await page.goto('/work/perspective/');
  m = page.locator('main');
  await expect(m).toContainText('AI company overviews that show their dates');
  await expect(m).toContainText('38');
  const t = await m.innerText();
  expect(t).not.toMatch(/no unit tests yet|hardening fixes are waiting/i);
  expect(t).not.toMatch(/kalshi|polymarket|prediction market|betting/i);
  await page.goto('/prompt-builder/');
  await expect(page.locator('body')).toContainText('Prompt Builder');
  await page.goto('/projects/');
  await page.getByRole('button', { name: 'Details', exact: true }).click();
  await expect(page.locator('main')).toContainText('Thirteen guided questions in three levels');
});

test('batch 5: Publish Kit and Iron Brief pages, and the four entry-only projects, carry their checked facts', async ({ page }) => {
  await page.goto('/work/publish-kit/');
  let m = page.locator('main');
  await expect(m).toContainText('Report only');
  await expect(m).toContainText('Limits I know about');
  await expect(m).toContainText('It has no automated tests');
  await page.goto('/work/iron-brief/');
  m = page.locator('main');
  await expect(m).toContainText('Sources shown, nothing invented');
  await expect(m).toContainText('159');
  await expect(m).toContainText('Paused since 24 October 2026');
  expect(await m.innerText()).not.toMatch(/Local Ops Router|Kalshi|Polymarket/i);
  await page.goto('/projects/');
  await page.getByRole('button', { name: 'Details', exact: true }).click();
  const main = page.locator('main');
  for (const t of ['A script that writes a digest of new AI models, datasets and research papers', 'a blank quiz for me to fill in']) await expect(main).toContainText(t);
  const all = await main.innerText();
  expect(all).not.toMatch(/dmvirongymmaintenance|onrender\.com|Squarespace/i);
});

test('batch 6: the seven older entries carry their checked facts, text only', async ({ page }) => {
  await page.goto('/projects/');
  await page.getByRole('button', { name: 'Details', exact: true }).click();
  const main = page.locator('main');
  await expect(main).toContainText('launched on 19 November 2026');
  const all = await main.innerText();
  expect(all).not.toMatch(/upcoming game/i);
  // ashline was put back to its pre-batch-6 text (Jeffrey, 8 December 2026)
  await expect(main).toContainText('Rust with the Bevy engine. 292 tests.');
  expect(all).not.toMatch(/fleet card/i);
  await expect(main).toContainText('83 tests passed in the recorded 30 October 2026 run');
  await expect(main).toContainText('90 tests passed in the recorded 30 October 2026 run');
  await expect(main).toContainText('170 tests in the recorded 30 October 2026 run');
  await expect(main).toContainText('MySQL game-library schema of 10 tables');
  await expect(main).toContainText('Offline settings checklist and DNS blocklist check');
});

test('Board Lab: case study page has the Addendum 11 sections, six pictures, the board-count fix and no links out', async ({ page }) => {
  const foreign: string[] = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (!['127.0.0.1', 'localhost'].includes(u.hostname) && u.protocol.startsWith('http')) foreign.push(r.url()); });
  const res = await page.goto('/work/board-lab/');
  expect(res?.status()).toBe(200);
  const m = page.locator('main');
  for (const t of [
    'A workbench for learning hardware',
    'Version 1.3 is installed on my Mac; there is no public repository and no live site.',
    'Version 1.2, 9 December 2026',
    'Version 1.3, 9 December 2026',
    'boards and a breadboard, modelled in code, each board with a clickable pin map',
    'lessons across six tracks; the wiring lessons have rules that reject a wrong or unsafe circuit',
    'unit tests, plus browser checks that drive the lessons and the desktop app',
    'From the project\'s verification record of 9 December 2026.',
    'trained on generated motion data',
    'The rules it keeps',
    'It is one offline file. No account, no server, no analytics.',
    'Wire: sensors and a drone track',
    'How it grew',
    'Four versions, 11 November to 9 December 2026.',
    'Problems along the way',
    'A servo that kept moving with the power cut',
    'Next is the real bench:',
  ]) await expect(m, t).toContainText(t);
  const text = await m.innerText();
  expect(text).not.toMatch(/\bten boards\b|\b10 boards\b/i);
  expect(text).not.toMatch(/amazon/i);
  await expect(m.locator('a[href^="http"]')).toHaveCount(0);
  await expect(m.locator('a[href*="github"]')).toHaveCount(0);

  // "How it grew" rows open on select
  const rows = page.locator('#since details.rf-item');
  await expect(rows).toHaveCount(5); // 1.0, 1.1, 1.2, 1.3 and the Mac install (live fix 14, 10 Dec 2026)
  for (let i = 0; i < 5; i++) {
    const row = rows.nth(i);
    await row.scrollIntoViewIfNeeded();
    await expect(row).not.toHaveAttribute('open', '');
    await row.locator('summary').click();
    await expect(row).toHaveAttribute('open', '');
    await expect(row.locator('.rf-body')).toBeVisible();
  }

  const imgs = page.locator('#sheet img');
  await expect(imgs).toHaveCount(6);
  for (let i = 0; i < 6; i++) { await imgs.nth(i).scrollIntoViewIfNeeded(); await expect.poll(() => imgs.nth(i).evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true); }
  const srcs = await imgs.evaluateAll((es) => es.map((e) => (e as HTMLImageElement).getAttribute('src') ?? ''));
  expect(srcs.slice(4)).toEqual(['/assets/board-lab-meter-640.webp', '/assets/board-lab-gps-640.webp']);
  const caps = (await page.locator('#sheet .sc-sheet-cap').allTextContents()).join(' ');
  const alts = (await imgs.evaluateAll((es) => es.map((e) => e.getAttribute('alt') ?? ''))).join(' ');
  expect(caps + ' ' + alts).not.toMatch(/amazon|\bJG\b/i);
  await page.waitForLoadState('networkidle');
  expect(foreign).toEqual([]);

  await page.goto('/projects/');
  await page.getByRole('button', { name: 'Details', exact: true }).click();
  const card = page.locator('article[data-project="Board Lab"]');
  const drawer = page.locator('[data-drawer-for="Board Lab"]');
  await expect(card).toHaveCount(1);
  await expect(drawer).toContainText('Nine boards and a breadboard, modelled in code');
  await expect(drawer).toContainText('Version 1.3.');
  await expect(card.locator('a[href="/work/board-lab/"]')).toHaveCount(1);
  const cover = card.locator('img.sc-thumb');
  await expect(cover).toHaveCount(1);
  await cover.scrollIntoViewIfNeeded();
  await expect.poll(() => cover.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  expect(await page.locator('main').innerText()).not.toMatch(/\bten boards\b/i);

  await page.goto('/control-room/');
  await expect(page.getByText('BAY 03 · 6 UNITS')).toBeVisible();
  const unit = page.locator('button[aria-expanded]').filter({ hasText: 'Board Lab' });
  await expect(unit).toHaveCount(1);
  await expect(unit).toContainText('U37');
  await unit.click();
  await expect(page.locator('a[href="/work/board-lab/"]').first()).toBeVisible();
  const room = await page.locator('body').innerText();
  expect(room).toContain('Nine boards and a breadboard, modelled in code');
  expect(room).not.toMatch(/\bten boards\b/i);
});

test('Cell Explorer: case study page has its sections, six pictures, the education-only line and no links out', async ({ page }) => {
  const foreign: string[] = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (!['127.0.0.1', 'localhost'].includes(u.hostname) && u.protocol.startsWith('http')) foreign.push(r.url()); });
  const res = await page.goto('/work/cell-explorer/');
  expect(res?.status()).toBe(200);
  const m = page.locator('main');
  for (const t of [
    'A cell you can take apart',
    'Research and education only, not medical advice.',
    'there is no public repository, and it has not been tried yet on my own Mac or PC',
    'You can open the app from this page',
    'clickable parts, each with a plain explainer',
    'The rules it keeps',
    'Those are not my work',
    'Six short processes',
    'How it came together',
    'Problems along the way',
    'Sources checked in version 1.1',
    'Where it stands',
    'It is a teaching picture, not a scale model',
  ]) await expect(m, t).toContainText(t);
  const text = await m.innerText();
  expect(text).not.toMatch(/diagnos|treatment|cure\b|prescri/i);
  await expect(m.locator('a[href^="http"]')).toHaveCount(0);
  await expect(m.locator('a[href*="github"]')).toHaveCount(0);

  const rows = page.locator('#since details.rf-item');
  await expect(rows).toHaveCount(4);
  for (let i = 0; i < 4; i++) {
    const row = rows.nth(i);
    await row.scrollIntoViewIfNeeded();
    await expect(row).not.toHaveAttribute('open', '');
    await row.locator('summary').click();
    await expect(row).toHaveAttribute('open', '');
    await expect(row.locator('.rf-body')).toBeVisible();
  }

  const imgs = page.locator('#sheet img');
  await expect(imgs).toHaveCount(6);
  for (let i = 0; i < 6; i++) {
    await imgs.nth(i).scrollIntoViewIfNeeded();
    await expect.poll(() => imgs.nth(i).evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true);
    await expect(imgs.nth(i)).toHaveAttribute('width', '640');
    await expect(imgs.nth(i)).toHaveAttribute('height', '384');
    expect(((await imgs.nth(i).getAttribute('alt')) ?? '').length).toBeGreaterThan(60);
  }
  const caps = (await page.locator('#sheet .sc-sheet-cap').allTextContents()).join(' ');
  const alts = (await imgs.evaluateAll((es) => es.map((e) => e.getAttribute('alt') ?? ''))).join(' ');
  expect(caps + ' ' + alts).not.toMatch(/\/Users\/|\/workspace\/|localhost|@/i);
  await page.waitForLoadState('networkidle');
  expect(foreign).toEqual([]);

  await page.goto('/projects/');
  await page.getByRole('button', { name: 'Details', exact: true }).click();
  const card = page.locator('article[data-project="Cell Explorer"]');
  await expect(card).toHaveCount(1);
  await expect(card).toContainText('Prototype');
  await expect(card).toContainText('six kinds of cell');
  await expect(card.locator('a[href="/work/cell-explorer/"]')).toHaveCount(1);
  const cover = card.locator('img.sc-thumb');
  await expect(cover).toHaveCount(1);
  await cover.scrollIntoViewIfNeeded();
  await expect.poll(() => cover.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);

  await page.goto('/control-room/');
  await expect(page.getByText('BAY 04 · 7 UNITS')).toBeVisible();
  const unit = page.locator('button[aria-expanded]').filter({ hasText: 'Cell Explorer' });
  await expect(unit).toHaveCount(1);
  await expect(unit).toContainText('U38');
  await unit.click();
  await expect(page.locator('a[href="/work/cell-explorer/"]').first()).toBeVisible();
  expect(await page.locator('body').innerText()).toContain('six kinds of cell');
});
