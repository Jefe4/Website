import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import SAMPLE from '../data/space-home/sample-2026-12-11.json';

// Space home (branch space-home, 11 Dec 2026; DESIGN-space-home.md 6.2): five steps on one pinned globe, Standard and
// Liquid as two designs, stacked sections on phones and with reduced motion, the static capture without script, and the
// four feed states (live, slow, error, empty) against mocked responses. Live feeds are OFF on the site; the tests turn the
// live path on for one page with window.__shLive.

const P_URL = 'https://perspective-web-azure.vercel.app/api/today.json';
const W_URL = 'https://watchtower-web-rust.vercel.app/api/feed.json?category=exploited';
const STEP_AT = [0.04, 0.22, 0.44, 0.69, 0.92];

// r2: Watchtower's public status feed (the shape checked on 11 Dec 2026: counts + results[] with name, state, href).
// Every test gets a mocked response by default, so none of them depends on the live feed.
const S_URL = 'https://watchtower-web-rust.vercel.app/api/status.json';
type Svc = [string, string];
const MIXED: Svc[] = [['Mock A', 'operational'], ['Mock B', 'operational'], ['Mock C', 'operational'], ['Mock D', 'operational'], ['Mock E', 'operational'], ['Mockdown', 'outage'], ['Mockdeg', 'degraded'], ['Mockmaint', 'maintenance']];
const statusBody = (list: Svc[]) => ({ generatedAt: '2026-12-11T14:50:24.916Z', cacheSeconds: 60, counts: { total: 9999 }, results: list.map(([name, state]) => ({ id: name, name, group: 'x', state, summary: '', statusUrl: '', href: '/outages/' + name.toLowerCase().replace(/ /g, '-'), checkedAt: '2026-12-11T14:50:23.000Z', incidents: [] })) });
async function mockStatus(page: Page, mode: 'ok' | 'error' | 'bad' | 'slow' = 'ok', list: Svc[] = MIXED, hits?: string[]) {
  await page.route(S_URL, async (route) => {
    hits?.push(route.request().url());
    if (mode === 'error') return route.fulfill({ status: 503, body: 'no' });
    if (mode === 'bad') return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"hello":1}' });
    if (mode === 'slow') await new Promise((r) => setTimeout(r, 6000));
    return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(statusBody(list)) });
  });
}
test.beforeEach(async ({ page }) => { await mockStatus(page); });

async function ready(page: Page) { await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-ready', '', { timeout: 15000 }); }
async function toStep(page: Page, n: number) {
  await page.evaluate((f) => { const r = document.querySelector('[data-sh-root]')!.getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top + (r.height - innerHeight) * f); }, STEP_AT[n - 1]);
  await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-step', String(n));
}
const axeHero = async (page: Page) => {
  const r = await new AxeBuilder({ page }).include('.sh-hero').analyze();
  return r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join(', '));
};

for (const design of ['classic', 'liquid'] as const) {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe('pinned, ' + design + ', ' + scheme, () => {
      test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference', colorScheme: scheme });

      test('five steps: arrive, step in, explore, the shift, the reveal; axe clean at every step', async ({ page }) => {
        await page.goto('/?design=' + design);
        await ready(page);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
        expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).toBe('sticky');
        // 1 Arrive: the headline in front of the globe, no panels.
        await toStep(page, 1);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
        expect(await page.locator('.sh-arrive').evaluate((e) => Number(getComputedStyle(e).opacity))).toBeGreaterThan(0.8);
        expect(await page.locator('.sh-face-a[data-face="p"]').evaluate((e) => getComputedStyle(e).opacity)).toBe('0');
        expect(await axeHero(page)).toEqual([]);
        // 2 Step in: the headline has faded into the globe; "AI today" and the selected place arrive.
        await toStep(page, 2);
        await expect.poll(() => page.locator('.sh-arrive').evaluate((e) => Number(getComputedStyle(e).opacity))).toBeLessThan(0.35);
        await expect.poll(() => page.locator('.sh-face-a[data-face="p"]').evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
        await expect(page.locator('.sh-face-a[data-face="p"] h3')).toHaveText('AI today');
        // 3 Explore: topic chips and "turn to" regions work.
        await toStep(page, 3);
        const globe = page.locator('.sh-globe-box');
        const g3 = (await globe.boundingBox())!;
        await expect(page.locator('[data-topic]')).toHaveText(['Top stories', 'AI', 'Tech', 'Science', 'Economy', 'World']);
        await expect.poll(() => page.locator('.sh-controls').evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
        await page.getByRole('button', { name: 'AI', exact: true }).click();
        await expect(page.getByRole('button', { name: 'AI', exact: true })).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator('[data-sh-place-name]')).toHaveText('Beijing');
        await page.getByRole('button', { name: 'Asia and Pacific' }).click();
        await page.getByRole('button', { name: 'Top stories' }).click();
        expect(await axeHero(page)).toEqual([]);
        // 4 The shift: same globe, same size, same place; panel contents cross-fade to Watchtower's. No outage rings.
        await toStep(page, 4);
        const g4 = (await globe.boundingBox())!;
        expect(Math.abs(g4.x - g3.x) + Math.abs(g4.y - g3.y) + Math.abs(g4.width - g3.width)).toBeLessThan(1);
        await expect.poll(() => page.locator('.sh-face-b[data-face="w"]').evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
        await expect(page.locator('.sh-face-a[data-face="w"] h3')).toHaveText('Down right now');
        await expect(page.locator('.sh-face-b[data-face="w"] h3')).toHaveText('Being exploited now');
        expect(await page.locator('.sh-face-a[data-face="p"]').evaluate((e) => (e as HTMLElement).inert)).toBe(true);
        expect(await page.locator('.sh-face-b[data-face="w"]').evaluate((e) => (e as HTMLElement).inert)).toBe(false);
        const fa = (await page.locator('.sh-frame-a').boundingBox())!;
        const wa = (await page.locator('.sh-face-a[data-face="w"]').boundingBox())!;
        expect(Math.abs(fa.x - wa.x) + Math.abs(fa.y - wa.y) + Math.abs(fa.width - wa.width)).toBeLessThan(1);
        expect(await axeHero(page)).toEqual([]);
        // 5 The reveal: honest, right after, with both case studies.
        await toStep(page, 5);
        await expect.poll(() => page.locator('.sh-reveal').evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
        await expect(page.getByRole('heading', { name: 'You just used two of my apps.' })).toBeVisible();
        await expect(page.locator('.sh-reveal').getByRole('link', { name: 'Perspective case study →' })).toHaveAttribute('href', '/work/perspective/');
        await expect(page.locator('.sh-reveal').getByRole('link', { name: 'Watchtower case study →' })).toHaveAttribute('href', '/work/watchtower/');
        expect(await axeHero(page)).toEqual([]);
      });
    });
  }
}

test.describe('Standard and Liquid are two designs', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('panels, type, chips and globe size change with the switch, and back', async ({ page }) => {
    await page.goto('/?design=classic');
    await ready(page);
    await toStep(page, 3);
    const look = () => page.evaluate(() => {
      const cs = (s: string) => getComputedStyle(document.querySelector(s)!);
      return { radius: cs('.sh-frame-a').borderTopLeftRadius, blur: cs('.sh-frame-a').backdropFilter, head: cs('.sh-h3').fontFamily, chip: cs('.sh-chip').borderTopLeftRadius, globe: document.querySelector('.sh-globe-box')!.getBoundingClientRect().width };
    });
    const std = await look();
    expect(std.radius).toBe('4px'); expect(std.chip).toBe('3px'); expect(std.head).toMatch(/Newsreader/); expect(std.blur).toBe('none');
    await page.locator('.ds').getByRole('button', { name: 'Liquid' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
    await expect.poll(async () => (await look()).radius).toBe('28px');
    const liq = await look();
    expect(liq.chip).toBe('999px'); expect(liq.head).toMatch(/Inter/); expect(liq.blur).toMatch(/blur/); expect(liq.globe).toBeGreaterThan(std.globe);
    await page.locator('.ds').getByRole('button', { name: 'Standard' }).click();
    await expect.poll(async () => (await look()).radius).toBe('4px');
    await page.goto('/?design=classic');
    await expect(page.locator('html')).not.toHaveAttribute('data-design', /.+/);
  });
});

for (const [name, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }]] as const) {
  test.describe('stacked: ' + name, () => {
    test.use(opts);
    for (const design of ['classic', 'liquid']) {
      test(design + ': no pinning; the steps are sections and the reveal sits between Perspective and Watchtower', async ({ page }) => {
        await page.goto('/?design=' + design);
        await ready(page);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
        expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).not.toBe('sticky');
        const y = (s: string) => page.locator(s).evaluate((e) => e.getBoundingClientRect().top + window.scrollY);
        const [p, r, w] = [await y('.sh-part-p'), await y('.sh-reveal'), await y('.sh-part-w')];
        expect(p).toBeLessThan(r); expect(r).toBeLessThan(w);
        for (const s of ['.sh-face-a[data-face="p"]', '.sh-face-b[data-face="w"]', '.sh-reveal']) expect(await page.locator(s).evaluate((e) => getComputedStyle(e).opacity), s).toBe('1');
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        expect(await axeHero(page)).toEqual([]);
      });
    }
  });
}

test.describe('without script', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  test('shows the real capture, the links and every list; no controls that need script', async ({ page }) => {
    await page.goto('/');
    const cap = page.locator('img.sh-capture');
    await expect(cap).toBeVisible();
    await expect(cap).toHaveAttribute('alt', /Perspective/);
    await expect(page.locator('.sh-controls')).toBeHidden();
    await expect(page.locator('canvas.sh-globe')).toBeHidden();
    await expect(page.locator('[data-sh-ai] li')).toHaveCount(SAMPLE.perspective.ai.length);
    await expect(page.locator('[data-sh-exploited] li')).toHaveCount(SAMPLE.watchtower.items.length);
    await expect(page.getByRole('link', { name: 'Watchtower case study →' })).toBeVisible();
  });
});

test.describe('lists for keyboard and screen readers', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('every story place on the globe is in the list; tabbing into the panels brings them on screen', async ({ page }) => {
    await page.goto('/');
    await ready(page);
    await expect(page.locator('[data-sh-places] [data-place]')).toHaveCount(SAMPLE.perspective.clusters.length);
    await page.locator('.sh-places > summary').focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-step', '3');
    await page.keyboard.press('Enter');
    const third = page.locator('[data-place="2"]');
    await third.focus(); await page.keyboard.press('Enter');
    await expect(page.locator('[data-sh-place-name]')).toHaveText(SAMPLE.perspective.clusters[2].place);
    await expect(third).toHaveAttribute('aria-pressed', 'true');
  });
});

// ---- the four feed states (live path on for this page only; the site itself has LIVE_FEEDS = false) ----
const today = { generatedAt: '2026-12-11T11:12:00.000Z', window: '24h', ai: [{ title: 'mock AI story', source: 'mock source', url: 'https://example.org/a', publishedAt: '2026-12-11T10:00:00.000Z' }],
  clusters: [{ place: 'Mockville', lat: 10, lon: 20, count: 3, topic: 'World', top: [{ title: 'mock story one', source: 'mock source', url: 'javascript:alert(1)', publishedAt: '2026-12-11T09:00:00.000Z' }] }] };
const feed = { generatedAt: '2026-12-11T11:10:00.000Z', items: [{ id: 'm1', title: 'mock exploited flaw', cves: ['CVE-0000-0001'], sourceName: 'mock', publishedAt: '2026-12-10T00:00:00.000Z', href: '/feed/m1', exploited: true, whatToDo: 'mock advice' }] };

async function withFeeds(page: Page, mode: 'live' | 'slow' | 'error' | 'empty') {
  await page.addInitScript(() => { (window as unknown as { __shLive: boolean }).__shLive = true; });
  for (const [url, body, empty] of [[P_URL, today, { generatedAt: today.generatedAt, window: '24h', clusters: [], ai: [] }], [W_URL, feed, { generatedAt: feed.generatedAt, items: [] }]] as const) {
    await page.route(url, async (route) => {
      if (mode === 'error') return route.fulfill({ status: 500, body: 'no' });
      if (mode === 'slow') await new Promise((r) => setTimeout(r, 6000));
      return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(mode === 'empty' ? empty : body) });
    });
  }
  await page.goto('/');
  await ready(page);
}

test.describe('feed states (mocked)', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('live: both feeds show, links are checked, the label says when it updated', async ({ page }) => {
    await withFeeds(page, 'live');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-feed-p', 'live');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-feed-w', 'live');
    await expect(page.locator('[data-sh-status="p"]')).toHaveText(/^Updated 6:12 AM ET · 3 stories/);
    await expect(page.locator('[data-sh-ai]')).toContainText('mock AI story');
    await expect(page.locator('[data-sh-place-name]')).toHaveText('Mockville');
    // A non-http link is shown as plain text, never as a link.
    await expect(page.locator('[data-sh-place-top] a')).toHaveCount(0);
    await expect(page.locator('[data-sh-exploited] a')).toHaveAttribute('href', 'https://watchtower-web-rust.vercel.app/feed/m1');
    await expect(page.locator('[data-sh-todo-text]')).toHaveText('mock advice');
  });
  test('slow: after the time limit the sample stays, labelled "Live data did not load."', async ({ page }) => {
    await withFeeds(page, 'slow');
    await expect(page.locator('[data-sh-status="p"]')).toHaveText('Loading today’s data…');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-feed-p', 'fallback', { timeout: 9000 });
    await expect(page.locator('[data-sh-status="p"]')).toHaveText('Sample from 11 December 2026. Live data did not load.');
    await expect(page.locator('[data-sh-place-name]')).toHaveText(SAMPLE.perspective.clusters[0].place);
  });
  test('error: the sample stays, labelled, and the page does not break', async ({ page }) => {
    const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
    await withFeeds(page, 'error');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-feed-w', 'fallback');
    await expect(page.locator('[data-sh-status="w"]')).toHaveText('Sample from 11 December 2026. Live data did not load.');
    await expect(page.locator('[data-sh-exploited] li')).toHaveCount(SAMPLE.watchtower.items.length);
    expect(errors).toEqual([]);
  });
  test('empty: plain empty states, no invented items', async ({ page }) => {
    await withFeeds(page, 'empty');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-feed-p', 'live');
    await expect(page.locator('[data-sh-ai]')).toHaveText('No AI stories in this window.');
    await expect(page.locator('[data-sh-place-name]')).toHaveText('No stories in this window.');
    await expect(page.locator('[data-sh-exploited]')).toHaveText('Nothing on the exploited list right now.');
    await expect(page.locator('[data-sh-todo]')).toBeHidden();
  });
  test('off (the site as built): no request to either feed, the sample is labelled as a sample', async ({ page }) => {
    const hits: string[] = []; page.on('request', (r) => { if (/vercel\.app/.test(r.url())) hits.push(r.url()); });
    await page.goto('/'); await ready(page);
    await page.waitForTimeout(500);
    expect(hits).toEqual([]);
    await expect(page.locator('[data-sh-status="p"]')).toHaveText('Sample from 11 December 2026. Headlines are placeholders until the live feed is switched on.');
  });
});

// ---------- r2 (11 Dec 2026): A3 headline, A4 intro, A5 Down right now, B6 panel size ----------
const up = (l: Svc[]) => l.filter((s) => s[1] === 'operational').length;

test.describe('r2: the headline switches off completely', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  for (const design of ['classic', 'liquid']) {
    test(design + ': drawn at step 1, gone (opacity, blur and shadow) from step 3 on, still in the page for screen readers', async ({ page }) => {
      await page.goto('/?design=' + design); await ready(page);
      await toStep(page, 1);
      expect(await page.locator('.sh-arrive').evaluate((e) => Number(getComputedStyle(e).opacity))).toBeGreaterThan(0.8);
      for (const n of [3, 4, 5]) {
        await toStep(page, n);
        await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-arrive-gone', '');
        const s = await page.locator('.sh-arrive').evaluate((e) => { const c = getComputedStyle(e); return { o: c.opacity, f: c.filter, c: c.clipPath, sh: getComputedStyle(e.querySelector('.sh-title')!).textShadow }; });
        expect(s.o).toBe('0'); expect(s.f).toBe('none'); expect(s.sh).toBe('none'); expect(s.c).not.toBe('none');
      }
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
      await toStep(page, 1); // and it comes back on the way up
      await expect(page.locator('[data-sh-stage]')).not.toHaveAttribute('data-arrive-gone', '');
      expect(await page.locator('.sh-arrive').evaluate((e) => Number(getComputedStyle(e).opacity))).toBeGreaterThan(0.8);
    });
    test(design + ': by the time step 2 is half over the headline is fully faded', async ({ page }) => {
      await page.goto('/?design=' + design); await ready(page);
      await page.evaluate(() => { const r = document.querySelector('[data-sh-root]')!.getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top + (r.height - innerHeight) * 0.22); });
      await expect.poll(() => page.locator('.sh-arrive').evaluate((e) => getComputedStyle(e).opacity)).toBe('0');
    });
  }
  test.describe('reduced motion keeps the headline in the stacked layout', () => {
    test.use({ reducedMotion: 'reduce' });
    test('headline stays drawn and in flow; nothing is switched off', async ({ page }) => {
      await page.goto('/'); await ready(page);
      await page.evaluate(() => window.scrollTo(0, 2000));
      await page.waitForTimeout(300);
      await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
      const s = await page.locator('.sh-arrive').evaluate((e) => ({ o: getComputedStyle(e).opacity, c: getComputedStyle(e).clipPath, pos: getComputedStyle(e).position, h: e.getBoundingClientRect().height }));
      expect(s.o).toBe('1'); expect(s.c).toBe('none'); expect(s.pos).not.toBe('absolute'); expect(s.h).toBeGreaterThan(50);
    });
  });
});

test.describe('r2: wording (DRAFT)', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('intro line and reveal line', async ({ page }) => {
    await page.goto('/'); await ready(page);
    await expect(page.locator('.sh-intro')).toHaveText('The globe above is a small live version of two of my apps, drawn in code. Every app screen further down is a real capture of something I built, with an honest account of what is finished.');
    await expect(page.locator('.sh-reveal-t')).toHaveText('The news on the globe was Perspective. The service status and security flaws are Watchtower.');
    expect(await page.locator('body').innerText()).not.toContain('Every screen on this page');
  });
});

test.describe('r2: Down right now from Watchtower’s status feed', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('mixed: "N of M services up" from the rows, the ones that are not up named by state, never the feed’s own counts', async ({ page }) => {
    await page.goto('/'); await ready(page);
    await toStep(page, 4);
    const box = page.locator('[data-sh-down]');
    await expect(box).toHaveAttribute('data-state', 'live');
    await expect(box.locator('.sh-down-sum')).toHaveText(up(MIXED) + ' of ' + MIXED.length + ' services up'); // the mock's counts.total says 9999 and is ignored
    await expect(box.locator('[data-group="outage"]')).toHaveText('Down: Mockdown');
    await expect(box.locator('[data-group="degraded"]')).toHaveText('Degraded: Mockdeg');
    await expect(box.locator('[data-group="maintenance"]')).toHaveText('Maintenance: Mockmaint');
    await expect(box.locator('[data-group="degraded"] a')).toHaveAttribute('href', 'https://watchtower-web-rust.vercel.app/outages/mockdeg');
    await expect(box.locator('.sh-status')).toHaveText('Checked 9:50 AM ET · from Watchtower’s public status feed');
    expect(await axeHero(page)).toEqual([]);
  });
  test('all up: says so, no empty rows', async ({ page }) => {
    const all: Svc[] = [['One', 'operational'], ['Two', 'operational'], ['Three', 'operational']];
    await page.unroute(S_URL); await mockStatus(page, 'ok', all);
    await page.goto('/'); await ready(page); await toStep(page, 4);
    await expect(page.locator('[data-sh-down] .sh-down-sum')).toHaveText('All 3 services up.');
    await expect(page.locator('[data-sh-down] .sh-down-row')).toHaveCount(0);
  });
  test('degraded only: says "Down: none." and names the degraded ones', async ({ page }) => {
    const l: Svc[] = [['One', 'operational'], ['Two', 'degraded']];
    await page.unroute(S_URL); await mockStatus(page, 'ok', l);
    await page.goto('/'); await ready(page); await toStep(page, 4);
    await expect(page.locator('[data-sh-down] .sh-down-sum')).toHaveText('1 of 2 services up');
    await expect(page.locator('[data-sh-down] [data-group="outage"]')).toHaveText('Down: none.');
    await expect(page.locator('[data-sh-down] [data-group="degraded"]')).toHaveText('Degraded: Two');
  });
  test('long lists are cut at eight names with "and N more"', async ({ page }) => {
    const l: Svc[] = Array.from({ length: 12 }, (_, i) => ['Svc' + i, 'outage'] as Svc);
    await page.unroute(S_URL); await mockStatus(page, 'ok', l);
    await page.goto('/'); await ready(page); await toStep(page, 4);
    await expect(page.locator('[data-sh-down] [data-group="outage"]')).toContainText('and 4 more');
    await expect(page.locator('[data-sh-down] [data-group="outage"] a')).toHaveCount(8);
  });
  for (const mode of ['error', 'bad'] as const) {
    test(mode + ': an honest short line with a link, no box of apologies, no page error', async ({ page }) => {
      const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
      await page.unroute(S_URL); await mockStatus(page, mode);
      await page.goto('/'); await ready(page); await toStep(page, 4);
      const box = page.locator('[data-sh-down]');
      await expect(box).toHaveAttribute('data-state', 'failed');
      await expect(box).toHaveText('Service status did not load just now. Open Watchtower →');
      expect(errors).toEqual([]);
    });
  }
  test('slow: "Checking service status…" shows, then the honest line after the time limit', async ({ page }) => {
    await page.unroute(S_URL); await mockStatus(page, 'slow');
    await page.goto('/'); await ready(page); await toStep(page, 4);
    await expect(page.locator('[data-sh-down]')).toHaveText('Checking service status…');
    await expect(page.locator('[data-sh-down]')).toHaveAttribute('data-state', 'failed', { timeout: 9000 });
  });
  test('nothing is requested until the visitor steps in (step 2), and then only once', async ({ page }) => {
    const hits: string[] = []; await page.unroute(S_URL); await mockStatus(page, 'ok', MIXED, hits);
    await page.goto('/'); await ready(page); await page.waitForTimeout(600);
    expect(hits).toEqual([]);
    await toStep(page, 2); await expect(page.locator('[data-sh-down]')).toHaveAttribute('data-state', 'live');
    await toStep(page, 4); await toStep(page, 2); await toStep(page, 4);
    expect(hits).toHaveLength(1);
  });
  test('the request is a plain GET with no custom headers and no cookies (no CORS preflight)', async ({ page }) => {
    let method = '', hdrs: Record<string, string> = {};
    await page.unroute(S_URL);
    await page.route(S_URL, (route) => { method = route.request().method(); hdrs = route.request().headers(); return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(statusBody(MIXED)) }); });
    await page.goto('/'); await ready(page); await toStep(page, 2);
    await expect(page.locator('[data-sh-down]')).toHaveAttribute('data-state', 'live');
    expect(method).toBe('GET'); expect(hdrs['cookie']).toBeUndefined(); expect(hdrs['authorization']).toBeUndefined(); expect(hdrs['content-type']).toBeUndefined();
  });
});

for (const [name, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }]] as const) {
  test.describe('r2 stacked: ' + name, () => {
    test.use(opts);
    test('status is fetched when the Watchtower part is near, and shows in the panel', async ({ page }) => {
      const hits: string[] = []; await page.unroute(S_URL); await mockStatus(page, 'ok', MIXED, hits);
      await page.goto('/'); await ready(page); await page.waitForTimeout(500);
      expect(hits).toEqual([]);
      await page.locator('.sh-part-w').scrollIntoViewIfNeeded();
      await expect(page.locator('[data-sh-down] .sh-down-sum')).toHaveText(up(MIXED) + ' of ' + MIXED.length + ' services up');
      expect(hits).toHaveLength(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    });
  });
}

test.describe('r2: without script the status line is not a promise nobody keeps', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  test('shows one plain line with a link', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-sh-down-loading]')).toBeHidden();
    await expect(page.locator('.sh-face-a[data-face="w"]')).toContainText('Service status needs scripts.', { useInnerText: true });
  });
});

test.describe('r2 B6: Standard and Liquid panels are as tall as their content', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  for (const design of ['classic', 'liquid']) {
    test(design + ': each frame matches the face on show, within the old cap, at steps 2, 3 and 4', async ({ page }) => {
      await page.goto('/?design=' + design); await ready(page);
      for (const [n, kind] of [[2, 'p'], [3, 'p'], [4, 'w']] as const) {
        await toStep(page, n);
        for (const side of ['a', 'b']) {
          await expect.poll(async () => {
            const f = (await page.locator('.sh-frame-' + side).boundingBox())!.height;
            const c = (await page.locator('.sh-face-' + side + '[data-face="' + kind + '"]').boundingBox())!.height;
            return Math.abs(f - c) < 1.5;
          }, { message: design + ' step ' + n + ' side ' + side }).toBe(true);
        }
      }
      // The Down right now panel (a short list) is much shorter than the old fixed 66vh frame.
      const old = 0.66 * 900;
      expect((await page.locator('.sh-frame-a').boundingBox())!.height).toBeLessThan(old * 0.7);
    });
  }
});

