import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Space home (branch space-home, 11 Dec 2026; r4): the globe is an atmospheric backdrop behind the headline. On wide screens
// with motion allowed the stage is pinned through three beats (Arrive, Approach, Hand off): the globe keeps turning and grows,
// then the headline and globe fade and hand off to the work below. Phones and reduced motion get the stacked layout, no script
// gets the headline alone. r4: Jeffrey did not want the hero to show that the globe was two projects, so these tests also hold
// the line that the hero names neither Perspective nor Watchtower, has no panels, and makes no request to any other host.

const AT = { arrive: 0.05, approach: 0.5, handoff: 0.85, end: 1 };

async function ready(page: Page) { await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-ready', '', { timeout: 15000 }); }
async function toP(page: Page, f: number) {
  await page.evaluate((f) => { const r = document.querySelector('[data-sh-root]')!.getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top + (r.height - innerHeight) * f); }, f);
  await page.waitForTimeout(120);
}
const axeHero = async (page: Page) => {
  const r = await new AxeBuilder({ page }).include('.sh-hero').include('.sh-under').analyze();
  return r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join(', '));
};
const globeWidth = (page: Page) => page.locator('.sh-globe-box').evaluate((e) => e.getBoundingClientRect().width);
const opacity = (page: Page, sel: string) => page.locator(sel).evaluate((e) => Number(getComputedStyle(e).opacity));

for (const design of ['classic', 'liquid'] as const) {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe('pinned, ' + design + ', ' + scheme, () => {
      test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference', colorScheme: scheme });

      test('three beats: arrive, approach (globe turns and grows behind the headline), hand off (both fade); axe clean', async ({ page }) => {
        await page.goto('/?design=' + design);
        await ready(page);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
        expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).toBe('sticky');
        // 1 Arrive: the headline in front of the globe, nothing else.
        await toP(page, AT.arrive);
        await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-step', '1');
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
        expect(await opacity(page, '.sh-arrive')).toBeGreaterThan(0.95);
        const w0 = await globeWidth(page);
        expect(await axeHero(page)).toEqual([]);
        // 2 Approach: the headline stays, the globe is bigger than at the start.
        await toP(page, AT.approach);
        await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-step', '2');
        expect(await opacity(page, '.sh-arrive')).toBeGreaterThan(0.95);
        await expect.poll(() => globeWidth(page)).toBeGreaterThan(w0 * 1.15);
        expect(await axeHero(page)).toEqual([]);
        // 3 Hand off: headline and globe fade together...
        await toP(page, AT.handoff);
        await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-step', '3');
        expect(await opacity(page, '.sh-arrive')).toBeLessThan(0.75);
        expect(await opacity(page, '.sh-globe-box')).toBeLessThan(0.5);
        // ...and at the end nothing of them is left drawn, while the headline stays in the page for screen readers.
        await toP(page, AT.end);
        await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-arrive-gone', '');
        expect(await opacity(page, '.sh-arrive')).toBe(0);
        expect(await opacity(page, '.sh-globe-box')).toBeLessThan(0.01);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
        // The next thing after the hero is the intro and the work below.
        await page.evaluate(() => window.scrollBy(0, 700));
        await expect(page.locator('.sh-intro')).toBeInViewport();
      });
    });
  }
}

test.describe('Standard and Liquid are two designs', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('type and globe size change with the switch, and back', async ({ page }) => {
    await page.goto('/?design=classic');
    await ready(page);
    const look = () => page.evaluate(() => {
      const cs = (s: string) => getComputedStyle(document.querySelector(s)!);
      return { head: cs('.sh-title').fontFamily, weight: cs('.sh-title').fontWeight, globe: document.querySelector('.sh-globe-box')!.getBoundingClientRect().width, dim: Number(cs('.sh-globe-box').opacity) };
    });
    const std = await look();
    expect(std.head).toMatch(/Newsreader/); expect(std.weight).toBe('400');
    await page.locator('.ds').getByRole('button', { name: 'Liquid' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
    await expect.poll(async () => (await look()).globe).toBeGreaterThan(std.globe * 1.1);
    const liq = await look();
    expect(liq.head).toMatch(/Inter/); expect(liq.weight).toBe('600');
    await page.locator('.ds').getByRole('button', { name: 'Standard' }).click();
    await expect.poll(async () => (await look()).globe).toBeLessThan(std.globe * 1.02);
    await page.goto('/?design=classic');
    await expect(page.locator('html')).not.toHaveAttribute('data-design', /.+/);
  });
});

for (const [name, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }]] as const) {
  test.describe('stacked: ' + name, () => {
    test.use(opts);
    for (const design of ['classic', 'liquid']) {
      test(design + ': no pinning; the headline sits in front of the globe, which stays behind it; nothing fades', async ({ page }) => {
        await page.goto('/?design=' + design);
        await ready(page);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
        expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).not.toBe('sticky');
        const g = (await page.locator('.sh-globe-box').boundingBox())!, h = (await page.locator('.sh-title').boundingBox())!;
        // the headline overlaps the globe (it is in front of it)
        expect(h.y).toBeGreaterThan(g.y - 1); expect(h.y + h.height).toBeLessThan(g.y + g.height + 1);
        await page.evaluate(() => window.scrollTo(0, 600)); await page.waitForTimeout(300);
        expect(await opacity(page, '.sh-arrive')).toBe(1);
        await expect(page.locator('[data-sh-stage]')).not.toHaveAttribute('data-arrive-gone', '');
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        expect(await axeHero(page)).toEqual([]);
      });
    }
  });
}

test.describe('without script', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  test('shows the headline and the intro; no globe, no capture of any app, no hint; the skip link works', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
    await expect(page.locator('.sh-globe-box')).toBeHidden();
    await expect(page.locator('.sh-hint')).toBeHidden();
    await expect(page.locator('.sh-hero img')).toHaveCount(0);
    await expect(page.locator('.sh-hero noscript')).toHaveCount(0);
    await expect(page.locator('.sh-intro')).toBeVisible();
    await expect(page.locator('.sh-skip')).toHaveAttribute('href', '#after-globe');
    await expect(page.locator('#after-globe')).toHaveCount(1);
  });
});

test.describe('keyboard', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('the skip link can be focused and jumps past the globe; the hero has no other focusable controls', async ({ page }) => {
    await page.goto('/'); await ready(page);
    await page.locator('.sh-skip').focus();
    await expect(page.locator('.sh-skip')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#after-globe$/);
    expect(await page.locator('.sh-hero a, .sh-hero button, .sh-hero [tabindex]').count()).toBe(1);
  });
});

test.describe('the globe: drag', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('it turns on its own until dragged, then stays where it was left', async ({ page }) => {
    await page.goto('/'); await ready(page); await page.waitForTimeout(1200);
    const shot = () => page.locator('.sh-globe').evaluate((c) => (c as HTMLCanvasElement).toDataURL());
    const a = await shot(); await page.waitForTimeout(700); const b = await shot();
    expect(a).not.toBe(b);
    // Drag on the globe, away from the headline text: near the top of the globe.
    const box = (await page.locator('.sh-globe').boundingBox())!;
    const x = box.x + box.width / 2, y = box.y + box.height * 0.12;
    await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 120, y + 10, { steps: 8 }); await page.mouse.up();
    await page.waitForTimeout(200);
    const c = await shot(); await page.waitForTimeout(700); const d = await shot();
    expect(c).not.toBe(a);
    expect(c).toBe(d);
  });
});

test.describe('r4: the hero does not present the globe as Perspective or Watchtower', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('no panel, no reveal, no app name, no app link, no case-study link inside the hero', async ({ page }) => {
    await page.goto('/'); await ready(page);
    for (const sel of ['.sh-part', '.sh-face', '.sh-frame', '.sh-reveal', '.sh-controls', '.sh-turn', '.sh-links', '.sh-capture', '[data-turn]', '[data-face]', '[data-part]']) await expect(page.locator('.sh-hero ' + sel), sel).toHaveCount(0);
    expect(await page.locator('.sh-hero a[href*="perspective"], .sh-hero a[href*="watchtower"], .sh-under a[href*="perspective"], .sh-under a[href*="watchtower"]').count()).toBe(0);
    const text = await page.evaluate(() => (document.querySelector('.sh-hero')!.textContent || '') + ' ' + (document.querySelector('.sh-under')!.textContent || '') + ' ' + Array.from(document.querySelectorAll('.sh-hero [aria-label], .sh-hero [alt]')).map((e) => (e.getAttribute('aria-label') || '') + ' ' + (e.getAttribute('alt') || '')).join(' '));
    for (const bad of [/perspective/i, /watchtower/i, /two apps/i, /two of my apps/i, /case study/i, /\blive\b/i, /\bsample\b/i, /placeholder/i, /today/i, /headline/i, /Take a look/, /\[[^\]]*\]/]) expect(text, String(bad)).not.toMatch(bad);
    await expect(page.locator('.sh-intro')).toHaveText('The globe above is drawn in code. Every app screen further down is a real capture of something I built, with an honest account of what is finished.');
    // The case-study links are still further down, in the work grid.
    expect(await page.locator('#work a[href="/work/perspective/"]').count()).toBeGreaterThan(0);
    expect(await page.locator('#work a[href="/work/watchtower/"]').count()).toBeGreaterThan(0);
  });
});

test.describe('r4: no outside request, no page error', () => {
  for (const [name, opts] of [
    ['desktop pinned', { viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' as const }],
    ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
    ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }],
  ] as const) {
    test.describe(name, () => {
      test.use(opts);
      for (const design of ['classic', 'liquid']) {
        test(design + ': every request stays on this site through the whole hero', async ({ page }) => {
          const outside: string[] = [];
          page.on('request', (r) => { const u = new URL(r.url()); if (!/^(127\.0\.0\.1|localhost)$/.test(u.hostname) && u.protocol.startsWith('http')) outside.push(r.method() + ' ' + r.url()); });
          const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
          await page.goto('/?design=' + design); await ready(page);
          if (name === 'desktop pinned') { for (const f of [0, 0.3, 0.5, 0.8, 1]) { await toP(page, f); await page.waitForTimeout(250); } }
          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(800);
          await page.waitForLoadState('networkidle');
          expect(outside, 'requests to other hosts').toEqual([]);
          expect(errors).toEqual([]);
        });
      }
    });
  }
});
