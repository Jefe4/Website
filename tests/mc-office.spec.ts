import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import data from '../data/mc-office.json';
import { EXTERNAL_ALLOW } from './routes';

// Mission Control design history page: the design timeline (#evolution) and the six office-style concepts (#world-styles).
// The case study itself only carries a short pointer (#office-design) so it stays light.
const CASE = '/work/mission-control/';
const ROUTE = '/work/mission-control/office/';
const steps = data.evolution.steps;
const cards = data.styles.cards;

const scrollAll = (page: Page) => page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
  window.scrollTo(0, 0);
});

test('timeline: ten steps, oldest first, each with a visible list of what changed', async ({ page }) => {
  await page.goto(ROUTE);
  const items = page.locator('#evolution .mo-tl > li');
  await expect(items).toHaveCount(steps.length);
  await expect(page.locator('#evolution h2')).toHaveText(data.evolution.heading);
  const stamps = await page.locator('#evolution .mo-tl time').evaluateAll((els) => els.map((e) => e.getAttribute('datetime') || ''));
  expect(stamps.length).toBe(steps.filter((s) => s.date).length);
  expect([...stamps].sort()).toEqual(stamps);
  for (const s of steps) {
    const li = page.locator('#mo-step-' + s.n);
    await expect(li.locator('h3.mo-h3')).toHaveText(s.title);
    await expect(li.locator('.mo-when')).toContainText(s.dateLabel);
    if (s.commit) await expect(li.locator('.mo-commit')).toHaveText(s.commit);
    await expect(li.locator('.mo-diff li')).toHaveCount(s.changes.length);
    await expect(li.locator('.mo-from')).toContainText('Source:');
  }
  // the prototype has no date and no picture, and says so instead of guessing
  await expect(page.locator('#mo-step-0 time')).toHaveCount(0);
  await expect(page.locator('#mo-step-0 .mo-gap')).toContainText('No date and no picture');
  await expect(page.locator('#mo-step-0 img')).toHaveCount(0);
  await expect(page.locator('#mo-step-5 .mo-gap')).toContainText('No picture of its own');
  await expect(page.locator('#evolution .mo-gaplist li')).toHaveCount(data.evolution.gaps.length);
});

test('timeline: every date label matches its ISO time in Eastern time', () => {
  for (const s of steps) {
    if (!s.date) { expect(s.dateLabel).toMatch(/not in the history/); continue; }
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).formatToParts(new Date(s.date)).map((x) => [x.type, x.value]));
    expect(s.dateLabel).toBe(p.day + ' ' + p.month + ' ' + p.year + ', ' + p.hour + ':' + p.minute + ' ' + p.dayPeriod + ' ET');
  }
});

test('timeline: pictures load, have alt text and sizes, and every srcset file exists', async ({ page, request }) => {
  await page.goto(ROUTE);
  await scrollAll(page);
  const pics = steps.filter((s) => s.image);
  expect(pics.length).toBe(7);
  for (const s of pics) {
    const img = page.locator('#mo-step-' + s.n + ' figure.mo-fig img');
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true);
    expect((await img.getAttribute('alt'))!.length).toBeGreaterThan(30);
    await expect(img).toHaveAttribute('width', String(s.image!.w));
    await expect(img).toHaveAttribute('height', String(s.image!.h));
    for (const w of s.image!.sizes) expect((await request.get('/assets/mc-evo-' + s.image!.key + '-' + w + '.webp')).status()).toBe(200);
  }
});

test('timeline: the two sliders compare real pictures and move by keyboard and by value', async ({ page }) => {
  await page.goto(ROUTE);
  for (const id of ['mo-start', 'mo-cmp-3']) {
    const fig = page.locator('#' + id);
    await expect(fig.locator('img')).toHaveCount(2);
    const range = fig.locator('input[type=range]');
    await range.fill('20');
    await expect(fig.locator('img.sc-ba-before')).toHaveCSS('clip-path', /80%/);
    await range.focus();
    await page.keyboard.press('ArrowRight');
    await expect(range).toHaveValue('21');
  }
});

test('styles: six concepts, each a code-drawn svg labelled as a concept, with sourced text', async ({ page, request }) => {
  await page.goto(ROUTE);
  const arts = page.locator('#world-styles article.mo-card');
  await expect(arts).toHaveCount(6);
  expect(cards.map((c) => c.country)).toEqual(['Japan', 'Scandinavia', 'Germany', 'United States', 'Italy', 'China']);
  for (const c of cards) {
    const a = page.locator('#mo-card-' + c.key).locator('xpath=ancestor::article');
    await expect(a.locator('h3')).toHaveText(c.name);
    await expect(a.locator('.mo-badge')).toContainText('not in the app');
    const img = a.locator('.mo-scene img.mo-svg');
    await expect(img).toHaveCount(1);
    await expect(img).toHaveAttribute('src', '/office-concepts/' + c.key + '.svg');
    expect(((await img.getAttribute('alt')) ?? '').length).toBeGreaterThan(60);
    await expect(img).toHaveAttribute('alt', c.figureAlt);
    const res = await request.get('/office-concepts/' + c.key + '.svg'); // the drawing is code-made, saved as a file at build time
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('image/svg+xml');
    const svg = await res.text();
    expect((svg.match(/<(polygon|path|circle|line)\b/g) ?? []).length).toBeGreaterThan(80);
    expect(svg).not.toMatch(/<image\b|data:image|href="http/);
    expect(svg).toContain('viewBox="-226 -90 496 346"');
    await expect(img).toHaveAttribute('width', '496');
    await expect(img).toHaveAttribute('height', '346');
    await expect(a.locator('.mo-text')).toContainText(c.defines.slice(0, 40));
    await expect(a.locator('.mo-list').first().locator('li')).toHaveCount(c.concept.length);
    const links = a.locator('.mo-links a');
    await expect(links).toHaveCount(c.sources.length);
    for (let k = 0; k < c.sources.length; k++) {
      await expect(links.nth(k)).toHaveAttribute('href', c.sources[k].url);
      await expect(links.nth(k)).toHaveAttribute('rel', /noopener/);
      expect(EXTERNAL_ALLOW.some((rx) => rx.test(c.sources[k].url)), c.sources[k].url).toBe(true);
    }
  }
});

test('styles: the concepts are different scenes (no two drawings are the same)', async ({ request }) => {
  const svgs = await Promise.all(cards.map(async (c) => (await request.get('/office-concepts/' + c.key + '.svg')).text()));
  expect(new Set(svgs).size).toBe(6);
  for (const s of svgs) expect(new Set(s.match(/<polygon[^>]*fill="#[0-9A-Fa-f]{3,6}"/g)).size).toBeGreaterThan(15);
});

test('the new sections add no outside request and no banned word', async ({ page }) => {
  const outside: string[] = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (u.protocol.startsWith('http') && u.hostname !== '127.0.0.1') outside.push(r.url()); });
  await page.goto(ROUTE);
  await scrollAll(page);
  expect(outside).toEqual([]);
  const text = await page.locator('#evolution, #world-styles').evaluateAll((els) => els.map((e) => (e as HTMLElement).innerText).join(' '));
  const html = await page.locator('#evolution, #world-styles').evaluateAll((els) => els.map((e) => e.innerHTML).join(' '));
  for (const bad of [/\bslate\b/i, /AIza/, /GOOGLE_API_KEY/, /\/Users\//, /\/workspace\//, /\bbet(s|ting)?\b/i, /\btrading\b/i]) { expect(text, String(bad)).not.toMatch(bad); expect(html, String(bad)).not.toMatch(bad); }
});

for (const width of [1440, 390]) {
  test('office sections fit the page at ' + width + ' px with no sideways scroll', async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(ROUTE);
    await scrollAll(page);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
    const wide = await page.locator('#evolution, #world-styles').locator('img, svg, figure, article, li').evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1).length);
    expect(wide).toBe(0);
  });
}

test('reduced motion: the sleeper marks hold still; with motion allowed they fade', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/office-concepts/china.svg'); // the drawing opened on its own, so its own style rules apply
  await expect(page.locator('.mo-zz')).toHaveCount(1);
  expect(await page.locator('.mo-zz').evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  expect(await page.locator('.mo-zz').evaluate((e) => getComputedStyle(e).animationName)).toBe('z');
});

for (const { width, theme } of [{ width: 1440, theme: 'light' }, { width: 390, theme: 'light' }, { width: 1440, theme: 'dark' }, { width: 390, theme: 'dark' }] as const) {
  test('axe on the two office sections @' + width + ' ' + theme + ': no serious or critical issues', async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.setViewportSize({ width, height: 900 });
    await page.goto(ROUTE);
    await scrollAll(page);
    const results = await new AxeBuilder({ page }).include('#evolution').include('#world-styles').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(bad.map((v) => v.impact + ' ' + v.id + ': ' + v.nodes.length + ' node(s) e.g. ' + v.nodes[0]?.target.join(' '))).toEqual([]);
  });
}

test('case study: a short pointer to the design history, six labelled thumbnails, no long sections', async ({ page, request }) => {
  await page.goto(CASE);
  const sec = page.locator('#office-design');
  await expect(sec.locator('h2')).toHaveText(data.teaser.heading);
  await expect(sec).toContainText(data.teaser.note);
  await expect(page.locator('#evolution, #world-styles')).toHaveCount(0);
  const thumbs = sec.locator('.mo-thumb');
  await expect(thumbs).toHaveCount(6);
  for (let k = 0; k < cards.length; k++) {
    await expect(thumbs.nth(k)).toHaveAttribute('href', ROUTE + '#mo-card-' + cards[k].key);
    await expect(thumbs.nth(k)).toContainText(cards[k].country);
  }
  await expect(sec.locator('.mo-btn')).toHaveAttribute('href', ROUTE);
  expect((await request.get(ROUTE)).status()).toBe(200);
  // every thumbnail link lands on a card that exists on the history page
  await page.goto(ROUTE);
  for (const c of cards) await expect(page.locator('#mo-card-' + c.key)).toHaveCount(1);
});

test('history page: one h1, a link back to the case study, jump links to both sections', async ({ page }) => {
  await page.goto(ROUTE);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('header nav a[href="/work/mission-control/"]')).toHaveCount(1);
  await expect(page.locator('footer a[href="/work/mission-control/"]')).toHaveCount(1);
  await expect(page.locator('.mo-jump a')).toHaveCount(2);
  await expect(page.locator('#evolution')).toBeVisible();
  await expect(page.locator('#world-styles')).toBeVisible();
});
