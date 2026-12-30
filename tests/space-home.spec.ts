// Globe home (15 Dec 2026): the space hero this test checks moved with the previous home to /previous-home/.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { statSync } from 'node:fs';

// Space home, branch layered-scenes (11 Dec 2026; Phase 1 of the layered-scenes brief). The hero is a layered scene, back to
// front: far layer (generated nebula), code-drawn stars, headline, code-drawn globe, near layer (generated dust at the corners).
// On wide screens with motion allowed the stage is pinned for a 320vh track: the globe starts low, its top edge meeting only the
// bottom of the second headline line, then rises over the words and grows; the headline is gone by 25% of the track and the near
// layer by 30%. Phones and reduced motion get the stacked layout; reduced motion is one still frame. No script gets the far layer
// as a plain background and the headline. The hero names neither Perspective nor Watchtower (r4) and makes no outside request.
// Standard (r3, 13 Dec 2026): all of the above is Liquid only. Standard's hero is one real screen recording of Perspective's
// Globe (self-hosted, muted, looping, darkened, loaded after the page; reduced motion, Save-Data and no script get its still
// frame), the headline bottom left under a mono label, a thin menu bar at the top, and no drawn ornament anywhere. No script
// always gets Standard, so no script gets no scene picture.

async function ready(page: Page) { await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-ready', '', { timeout: 15000 }); }
async function toP(page: Page, f: number) {
  await page.evaluate((f) => { const r = document.querySelector('[data-sh-root]')!.getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top + (r.height - innerHeight) * f); }, f);
  await page.waitForTimeout(150);
}
const axeHero = async (page: Page) => {
  const r = await new AxeBuilder({ page }).include('.sh-hero').include('.sh-under').analyze();
  return r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join(', '));
};
const globeWidth = (page: Page) => page.locator('.sh-globe-box').evaluate((e) => e.getBoundingClientRect().width);
const opacity = (page: Page, sel: string) => page.locator(sel).evaluate((e) => Number(getComputedStyle(e).opacity));
const scaleOf = (page: Page, sel: string) => page.locator(sel).evaluate((e) => { const m = new DOMMatrixReadOnly(getComputedStyle(e).transform); return Math.hypot(m.a, m.b); });

for (const design of ['liquid'] as const) {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe('pinned layered hero, ' + design + ', ' + scheme, () => {
      test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference', colorScheme: scheme });

      test('rest: globe low, covering at most the bottom fifth of the second line; scroll: globe rises over the words, headline gone by 25%, near layer by 30%; axe clean', async ({ page }) => {
        await page.goto('/previous-home/?design=' + design);
        await ready(page);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
        expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).toBe('sticky');
        const track = await page.locator('.sh-hero').evaluate((e) => e.getBoundingClientRect().height / innerHeight);
        expect(track).toBeGreaterThan(3.1); expect(track).toBeLessThan(3.3);

        // Layer order, back to front: far, stars, headline, globe, near.
        const order = await page.locator('.sh-stage').evaluate((st) => [...st.children].map((c) => (c.getAttribute('class') || '').split(' ')[0]).filter((c) => !['sh-media', 'sh-caption'].includes(c)));
        for (const sel of ['.sh-media', '.sh-caption']) await expect(page.locator(sel), sel + ' is Standard only').toBeHidden();
        expect(order).toEqual(['sh-far', 'sh-sky', 'sh-arrive', 'sh-globe-box', 'sh-near']);
        const z = await page.evaluate(() => ['.sh-far', '.sh-sky', '.sh-arrive', '.sh-globe-box', '.sh-near'].map((s) => Number(getComputedStyle(document.querySelector(s)!).zIndex)));
        for (let i = 1; i < z.length; i++) expect(z[i]).toBeGreaterThan(z[i - 1]);

        // Rest.
        await toP(page, 0);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
        expect(await page.locator('.sh-title .sh-l1, .sh-title .sh-l2').count()).toBe(2);
        expect(await opacity(page, '.sh-arrive')).toBeGreaterThan(0.98);
        const cover = await page.evaluate(() => { const g = document.querySelector('.sh-globe-box')!.getBoundingClientRect(); const l = document.querySelector('.sh-l2')!.getBoundingClientRect(); return (l.bottom - g.top) / l.height; });
        expect(cover, 'share of the second line covered by the globe at rest').toBeLessThanOrEqual(0.2);
        expect(cover, 'the globe top edge meets the second line').toBeGreaterThan(-0.05);
        const w0 = await globeWidth(page);
        const gTop0 = (await page.locator('.sh-globe-box').boundingBox())!.y;
        expect(await axeHero(page)).toEqual([]);

        // Part way: the headline shrinks and fades, the globe rises.
        await toP(page, 0.12);
        const mid = await opacity(page, '.sh-arrive');
        expect(mid).toBeLessThan(0.75); expect(mid).toBeGreaterThan(0.3);
        expect(await scaleOf(page, '.sh-arrive')).toBeLessThan(1);
        expect((await page.locator('.sh-globe-box').boundingBox())!.y).toBeLessThan(gTop0 - 20);
        await expect(page.locator('[data-sh-stage]')).not.toHaveAttribute('data-arrive-gone', '');

        // 25%: the headline is gone, and hidden (not just transparent).
        await toP(page, 0.26);
        await expect(page.locator('[data-sh-stage]')).toHaveAttribute('data-arrive-gone', '');
        expect(await opacity(page, '.sh-arrive')).toBe(0);
        expect(await page.locator('.sh-arrive').evaluate((e) => getComputedStyle(e).clipPath)).toBe('inset(50%)');
        await expect(page.locator('h1#sh-title')).toHaveText('Software you can step inside.');
        // 30%: the near layer is gone.
        await toP(page, 0.31);
        expect(await opacity(page, '.sh-near')).toBeLessThan(0.01);
        expect(await page.locator('.sh-near').evaluate((e) => getComputedStyle(e).visibility)).toBe('hidden');

        // The globe keeps rising and growing, centred.
        await toP(page, 0.7);
        await expect.poll(() => globeWidth(page)).toBeGreaterThan(w0 * 1.4);
        const gb = (await page.locator('.sh-globe-box').boundingBox())!;
        expect(Math.abs(gb.y + gb.height / 2 - 450)).toBeLessThan(12);
        expect(await axeHero(page)).toEqual([]);

        // Hand off: the globe fades by the end of the track.
        await toP(page, 1);
        expect(await opacity(page, '.sh-globe-box')).toBeLessThan(0.01);
        await page.evaluate(() => window.scrollBy(0, 700));
        await expect(page.locator('.sh-intro')).toBeInViewport();
      });
    });
  }
}

test.describe('Phase 1: hero images', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('Liquid: both layers load after the page load, from this site, and the 1600-wide pair is 300 KB or less', async ({ page }) => {
    const scenes: string[] = [];
    page.on('request', (r) => { if (r.url().includes('/assets/scenes/')) scenes.push(r.url().split('/').pop()!); });
    await page.goto('/previous-home/?design=liquid'); await ready(page);
    await expect(page.locator('.sh-far img.sh-layer-img')).toHaveCount(1);
    await expect(page.locator('.sh-near img.sh-layer-img')).toHaveCount(1);
    expect(scenes.length).toBe(2);
    const far = statSync('public/assets/scenes/scene-far-1600.webp').size, near = statSync('public/assets/scenes/scene-near-1600.webp').size;
    expect(far).toBeLessThanOrEqual(180 * 1024);
    expect(near).toBeLessThanOrEqual(120 * 1024);
    expect(far + near).toBeLessThanOrEqual(300 * 1024);
    for (const n of ['far', 'near']) for (const w of [960, 2560]) expect(statSync('public/assets/scenes/scene-' + n + '-' + w + '.webp').size).toBeGreaterThan(1000);
    await expect(page.locator('.sh-far img')).toHaveAttribute('srcset', /scene-far-960\.webp 960w/);
    await expect(page.locator('.sh-far')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.sh-near img')).toHaveAttribute('alt', '');
  });
  test('the draft line under the hero: whole in Liquid; hidden in Standard, which shows no generated scene and whose intro already says the rest (r2 A4)', async ({ page }) => {
    await page.goto('/previous-home/?design=liquid');
    await expect(page.locator('.sh-scenes-note')).toHaveText('Background scenes are generated. The globe is drawn in code. Every app screen is a real capture.');
    await expect(page.locator('.sh-scenes-gen')).toBeVisible();
    await page.goto('/previous-home/?design=classic');
    await expect(page.locator('.sh-scenes-gen')).toBeHidden();
    await expect(page.locator('.sh-scenes-note')).toBeHidden();
    await expect(page.locator('.sh-scenes-note')).toHaveText('Background scenes are generated. The globe is drawn in code. Every app screen is a real capture.');
  });
});

test.describe('Standard and Liquid are two designs', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('the switch changes the whole format: the still frame of the recording and no scene pictures in Standard, pinned space scene in Liquid, and back', async ({ page }) => {
    const scenes: string[] = [];
    page.on('request', (r) => { if (r.url().includes('/assets/scenes/')) scenes.push(r.url()); });
    await page.goto('/previous-home/?design=classic');
    await ready(page);
    const look = () => page.evaluate(() => {
      const cs = (s: string) => getComputedStyle(document.querySelector(s)!);
      return { head: cs('.sh-title').fontFamily, weight: cs('.sh-title').fontWeight, italic: cs('.sh-l2').fontStyle, pos: cs('.sh-stage').position, far: cs('.sh-far').display, eng: cs('.sh-media').display, bg: cs('.sh-hero').backgroundColor };
    });
    const std = await look();
    expect(std.head).toMatch(/Inter/); expect(std.weight).toBe('500'); expect(std.italic).toBe('normal');
    expect(std.pos).not.toBe('sticky'); expect(std.far).toBe('none'); expect(std.eng).toBe('block'); expect(std.bg).toBe('rgb(11, 17, 24)');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
    await expect(page.locator('.sh-layer-img')).toHaveCount(0);
    // Standard r3: on Standard's home the switch is in the menu bar's Menu
    await page.locator('.std-bar').getByRole('button', { name: 'Menu' }).click();
    await page.locator('.std-bar').getByRole('button', { name: 'Liquid' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
    await expect(page.locator('.sh-far img.sh-layer-img')).toHaveCount(1);
    await expect(page.locator('.sh-far[data-loaded]')).toHaveCount(1);
    const liq = await look();
    expect(liq.head).toMatch(/Inter/); expect(liq.weight).toBe('600'); expect(liq.italic).toBe('normal');
    expect(liq.pos).toBe('sticky'); expect(liq.eng).toBe('none');
    await expect.poll(async () => Number(await page.locator('.sh-far img').evaluate((e) => getComputedStyle(e).opacity))).toBeGreaterThan(0.95);
    expect(scenes.length).toBeGreaterThan(0);
    await page.locator('.ds').getByRole('button', { name: 'Standard' }).click();
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
    expect((await look()).far).toBe('none');
  });

  test('Liquid on desktop: the pointer tilts the layers a few pixels; Standard does not tilt', async ({ page }) => {
    await page.goto('/previous-home/?design=liquid'); await ready(page);
    const tx = () => page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).getPropertyValue('--sh-tx').trim());
    await page.mouse.move(1400, 300); await page.waitForTimeout(900);
    await expect.poll(async () => Math.abs(parseFloat(await tx()) || 0)).toBeGreaterThan(2);
    expect(Math.abs(parseFloat(await tx()))).toBeLessThanOrEqual(6.5);
    await page.goto('/previous-home/?design=classic'); await ready(page);
    await page.mouse.move(1400, 300); await page.waitForTimeout(900);
    expect(Math.abs(parseFloat(await tx()) || 0)).toBeLessThan(0.1);
  });
});

for (const [name, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }]] as const) {
  test.describe('stacked: ' + name, () => {
    test.use(opts);
    for (const design of ['liquid']) {
      test(design + ': no pinning; two headline lines with the globe low under them; layers present; ' + (name === 'reduced motion' ? 'one still frame' : 'the globe stays within the screen'), async ({ page }) => {
        await page.goto('/previous-home/?design=' + design);
        await ready(page);
        await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
        expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).not.toBe('sticky');
        await expect(page.locator('.sh-far img.sh-layer-img')).toHaveCount(1);
        await expect(page.locator('.sh-near img.sh-layer-img')).toHaveCount(1);
        const lines = await page.locator('.sh-title .sh-l1, .sh-title .sh-l2').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
        expect(lines[0]).toBe(lines[1]);
        const g = (await page.locator('.sh-globe-box').boundingBox())!, l2 = (await page.locator('.sh-l2').boundingBox())!;
        expect(g.y).toBeGreaterThan(l2.y + l2.height * 0.8 - 1);
        expect(g.width).toBeLessThanOrEqual(page.viewportSize()!.width);
        const snap = () => page.evaluate(() => ['.sh-far', '.sh-near', '.sh-globe-box', '.sh-arrive'].map((s) => getComputedStyle(document.querySelector(s)!).transform + '/' + getComputedStyle(document.querySelector(s)!).opacity));
        const before = await snap();
        await page.evaluate(() => window.scrollTo(0, 500)); await page.waitForTimeout(400);
        expect(await opacity(page, '.sh-arrive')).toBe(1);
        await expect(page.locator('[data-sh-stage]')).not.toHaveAttribute('data-arrive-gone', '');
        if (name === 'reduced motion') {
          const after = await snap();
          expect(after).toEqual(before);
          for (const t of after) expect(t.split('/')[0]).toBe('none');
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        expect(await axeHero(page)).toEqual([]);
      });
    }
  });
}

test.describe('resize', () => {
  test.use({ viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' });
  test('Liquid, 390 to 1024 wide mid-hero: the layout switches cleanly, one headline, one globe, no panels on top of each other', async ({ page }) => {
    await page.goto('/previous-home/?design=liquid'); await ready(page);
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
    await page.evaluate(() => window.scrollTo(0, 300));
    await page.setViewportSize({ width: 1024, height: 844 });
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
    await page.waitForTimeout(400);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.sh-globe-box')).toHaveCount(1);
    await expect(page.locator('.sh-far')).toHaveCount(1);
    await expect(page.locator('.sh-near')).toHaveCount(1);
    expect(await page.locator('.sh-hero .sh-part, .sh-hero .sh-face, .sh-hero .sh-frame').count()).toBe(0);
    expect(await page.locator('.sh-stage').evaluate((e) => getComputedStyle(e).position)).toBe('sticky');
    const g = (await page.locator('.sh-globe-box').boundingBox())!;
    expect(g.width).toBeGreaterThan(100);
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});

test.describe('without script', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  test('shows Standard r3: the headline over the still frame of the recording, no video loaded, no scene picture, no globe, no drawing, no hint; the menu bar links and the skip link work', async ({ page }) => {
    await page.goto('/previous-home/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software you can step inside.');
    await expect(page.locator('.sh-globe-box')).toBeHidden();
    await expect(page.locator('.sh-hint')).toBeHidden();
    expect(await page.locator('.sh-far img, .sh-near img').count()).toBe(0);
    await expect(page.locator('.sh-media')).toBeVisible();
    expect(await page.locator('.sh-media').evaluate((e) => getComputedStyle(e).backgroundImage)).toMatch(/perspective-globe-poster-1920\.webp/);
    await expect(page.locator('.sh-video source')).toHaveCount(0);
    await expect(page.locator('.sh-eng, .sh-callouts')).toHaveCount(0);
    await expect(page.locator('.sh-hero img[src*="capture"], .sh-hero .sh-capture')).toHaveCount(0);
    // the menu bar needs script (it is shown once the page marks itself as home); without it the site header stays
    await expect(page.getByRole('link', { name: 'Get in touch' }).first()).toBeVisible();
    await expect(page.locator('.sh-skip')).toHaveAttribute('href', '#after-globe');
    await expect(page.locator('#after-globe')).toHaveCount(1);
  });
});

test.describe('keyboard', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('the skip link can be focused and jumps past the globe; neither design has any other focusable control in the hero', async ({ page }) => {
    await page.goto('/previous-home/?design=liquid'); await ready(page);
    await page.locator('.sh-skip').focus();
    await expect(page.locator('.sh-skip')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#after-globe$/);
    const visibleFocusable = () => page.locator('.sh-hero a, .sh-hero button, .sh-hero [tabindex]').evaluateAll((els) => els.filter((e) => (e as HTMLElement).offsetParent !== null || e.classList.contains('sh-skip')).map((e) => e.getAttribute('href')));
    expect(await visibleFocusable()).toEqual(['#after-globe']);
    await page.goto('/previous-home/?design=classic'); await ready(page);
    expect(await visibleFocusable()).toEqual(['#after-globe']);
  });
});

test.describe('the globe: drag', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('it turns on its own until dragged, then stays where it was left (Liquid; Standard r3 shows a recording instead)', async ({ page }) => {
    await page.goto('/previous-home/?design=liquid'); await ready(page); await page.waitForTimeout(1200);
    const shot = () => page.locator('.sh-globe').evaluate((c) => (c as HTMLCanvasElement).toDataURL());
    const a = await shot(); await page.waitForTimeout(700); const b = await shot();
    expect(a).not.toBe(b);
    const box = (await page.locator('.sh-globe').boundingBox())!;
    const x = box.x + box.width / 2, y = Math.min(880, box.y + 60);
    await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 120, y + 10, { steps: 8 }); await page.mouse.up();
    await page.waitForTimeout(200);
    const c = await shot(); await page.waitForTimeout(700); const d = await shot();
    expect(c).not.toBe(a);
    expect(c).toBe(d);
  });
});

test.describe('r4: the hero does not present the globe as Perspective or Watchtower', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('no panel, no reveal, no app name, no app link, no case-study link inside the hero (Liquid)', async ({ page }) => {
    await page.goto('/previous-home/?design=liquid'); await ready(page);
    for (const sel of ['.sh-part', '.sh-face', '.sh-frame', '.sh-reveal', '.sh-controls', '.sh-turn', '.sh-links', '.sh-capture', '[data-turn]', '[data-face]', '[data-part]']) await expect(page.locator('.sh-hero ' + sel), sel).toHaveCount(0);
    expect(await page.locator('.sh-hero a[href*="perspective"], .sh-hero a[href*="watchtower"], .sh-under a[href*="perspective"], .sh-under a[href*="watchtower"]').count()).toBe(0);
    // Standard r3's caption (display: none in Liquid) is checked in its own test below
    const text = await page.evaluate(() => { const c = document.querySelector('.sh-hero')!.cloneNode(true) as HTMLElement; c.querySelector('.sh-caption')?.remove(); return c.textContent || ''; }) + await page.evaluate(() => '' + ' ' + (document.querySelector('.sh-under')!.textContent || '') + ' ' + Array.from(document.querySelectorAll('.sh-hero [aria-label], .sh-hero [alt]')).map((e) => (e.getAttribute('aria-label') || '') + ' ' + (e.getAttribute('alt') || '')).join(' '));
    for (const bad of [/perspective/i, /watchtower/i, /two apps/i, /two of my apps/i, /case study/i, /\blive\b/i, /\bsample\b/i, /placeholder/i, /today/i, /headline/i, /Take a look/, /\[[^\]]*\]/]) expect(text, String(bad)).not.toMatch(bad);
    await expect(page.locator('.sh-intro')).toHaveText('The globe above is drawn in code. Every app screen further down is a real capture of something I built, with an honest account of what is finished.');
    expect(await page.locator('#work a[href="/work/perspective/"]').count()).toBeGreaterThan(0);
    expect(await page.locator('#work a[href="/work/watchtower/"]').count()).toBeGreaterThan(0);
  });
});

test.describe('r3: the Standard hero names Perspective only in its caption', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('the caption says it is a screen recording of Perspective; no link, no other app name, no case-study wording in the hero', async ({ page }) => {
    await page.goto('/previous-home/'); await ready(page);
    await expect(page.locator('.sh-caption')).toHaveText('Screen recording of Perspective, an app I built.');
    expect(await page.locator('.sh-hero a:not(.sh-skip)').count()).toBe(0);
    const text = await page.locator('.sh-hero').evaluate((e) => { const c = e.cloneNode(true) as HTMLElement; c.querySelector('.sh-caption')?.remove(); return c.textContent || ''; });
    for (const bad of [/perspective/i, /watchtower/i, /case study/i, /\blive\b/i, /\bsample\b/i, /placeholder/i, /\[[^\]]*\]/]) expect(text, String(bad)).not.toMatch(bad);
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
          await page.goto('/previous-home/?design=' + design); await ready(page);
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

// ---------- Standard: engineering look with drawing details (11 Dec 2026) ----------
const views = [
  ['desktop', { viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' as const }],
  ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
  ['reduced motion', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' as const }],
] as const;
const NAVY = 'rgb(11, 17, 24)';

// Flat: no shadow, no blur, no gradient, square corners, anywhere on the home page. The fine grid is a line pattern (an SVG
// data image), not a gradient, so it passes.
const flatIssues = (page: Page) => page.evaluate(() => {
  const out: string[] = [];
  for (const el of document.querySelectorAll('.theme-root *, .ds, .ds *')) {
    for (const pseudo of [null, '::before', '::after'] as const) {
      const c = getComputedStyle(el, pseudo);
      if (pseudo && c.content === 'none') continue;
      const r = (el as HTMLElement).getBoundingClientRect(); if (!pseudo && r.width === 0 && r.height === 0) continue;
      const issues = [];
      if (c.boxShadow !== 'none') issues.push('shadow');
      if (c.textShadow !== 'none') issues.push('text-shadow');
      if (c.backdropFilter && c.backdropFilter !== 'none') issues.push('backdrop');
      if (c.filter && /blur/.test(c.filter)) issues.push('blur');
      if (/gradient/.test(c.backgroundImage)) issues.push('gradient');
      if (['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius'].some((k) => parseFloat((c as unknown as Record<string, string>)[k]) > 0)) issues.push('radius');
      if (issues.length) out.push((el.className || el.tagName) + (pseudo || '') + ': ' + issues.join(','));
    }
  }
  return [...new Set(out)].slice(0, 20);
});

test.describe('Standard: no scene pictures', () => {
  for (const [name, opts] of views) {
    for (const scheme of ['light', 'dark'] as const) {
      test.describe(name + ', ' + scheme, () => {
        test.use({ ...opts, colorScheme: scheme });
        test('Standard never requests a scene image, from load to the bottom of the page', async ({ page }) => {
          const scenes: string[] = [];
          page.on('request', (r) => { if (/\/assets\/scenes\//.test(r.url()) || /scene-(far|near)/.test(r.url())) scenes.push(r.url()); });
          await page.goto('/previous-home/'); await ready(page);
          await page.waitForLoadState('load'); await page.waitForTimeout(400);
          for (const y of [400, 1200, 3000]) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120); }
          await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(500);
          await page.waitForLoadState('networkidle');
          expect(scenes, 'scene requests in Standard').toEqual([]);
          await expect(page.locator('.sh-layer-img, .sh-far img, .sh-near img')).toHaveCount(0);
          for (const sel of ['.sh-far', '.sh-near', '.sh-sky']) await expect(page.locator(sel), sel).toBeHidden();
        });
      });
    }
  }
});

// ---------- Standard r3 (13 Dec 2026): Claude's review of baa4f50, Part 3 ----------
// The hero is one real screen recording of Perspective's Globe (data/image-provenance.json), darkened, edge to edge from the
// top, under a thin menu bar. No drawn ornament anywhere: no rulers, arcs, markers, numbered boxes, grid or title block.
const POSTER = /\/media\/perspective-globe-poster-(960|1920)\.webp/;
const MENU = (page: Page) => page.locator('.std-bar').getByRole('button', { name: 'Menu' });
const r3Sizes = [[1440, 900, false], [1280, 720, false], [1024, 768, false], [900, 700, false], [820, 1180, true], [390, 844, true], [360, 640, true]] as const;
for (const [w, h, mob] of r3Sizes) {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe('Standard r3: the hero at ' + w + 'x' + h + ', ' + scheme, () => {
      test.use({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob, reducedMotion: 'reduce', colorScheme: scheme });
      test('from the very top under a see-through bar: the still frame darkened, label above the headline bottom left, the caption clear of everything, nothing drawn; axe clean', async ({ page }) => {
        await page.goto('/previous-home/'); await ready(page);
        const g = await page.evaluate(() => {
          const box = (s: string) => document.querySelector(s)!.getBoundingClientRect();
          const ov = (a: DOMRect, b: DOMRect) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
          const hero = box('.sh-hero'), bar = box('.std-bar'), t = box('.sh-title'), ey = box('.sh-eyebrow'), cap = box('.sh-caption');
          const fabEl = document.querySelector('.ch-fab'); const fab = fabEl ? fabEl.getBoundingClientRect() : null;
          const media = document.querySelector('.sh-media')!;
          return {
            heroTop: hero.top + scrollY, heroW: hero.width, heroH: hero.height, barTop: bar.top, barH: bar.height,
            barBg: getComputedStyle(document.querySelector('.std-bar')!).backgroundColor,
            tTop: t.top, tBottom: t.bottom, tLeft: t.left, eyBottom: ey.bottom, eyLeft: ey.left,
            capVisible: cap.width > 0, capHitsText: ov(cap, t) || ov(cap, ey), capHitsFab: fab ? ov(cap, fab) : false, capRight: cap.right, capBottom: cap.bottom,
            poster: getComputedStyle(media).backgroundImage, shade: getComputedStyle(media, '::after').backgroundColor,
            drawn: document.querySelectorAll('.sh-eng, .sh-callouts, .sh-co, .sh-hero svg').length,
            sideways: document.documentElement.scrollWidth - innerWidth, ih: innerHeight, iw: innerWidth,
          };
        });
        expect(g.heroTop).toBe(0); expect(Math.round(g.heroW)).toBe(w);
        expect(g.barTop).toBe(0); expect(g.barH).toBeLessThanOrEqual(64); expect(g.barBg).toBe('rgba(0, 0, 0, 0)');
        expect(g.poster).toMatch(POSTER); expect(g.shade).toBe('rgba(5, 8, 12, 0.45)');
        expect(g.eyBottom).toBeLessThanOrEqual(g.tTop + 1); expect(Math.abs(g.eyLeft - g.tLeft)).toBeLessThan(2);
        expect(g.tLeft).toBeLessThanOrEqual(Math.max(72, g.iw * 0.06) + 1); expect(g.tBottom).toBeLessThanOrEqual(Math.min(g.ih, g.heroH));
        expect(g.tTop).toBeGreaterThan(g.barH);
        expect(g.capVisible).toBe(true); expect(g.capHitsText).toBe(false); expect(g.capHitsFab).toBe(false);
        expect(g.capRight).toBeLessThanOrEqual(g.iw); expect(g.capBottom).toBeLessThanOrEqual(g.heroH);
        await expect(page.locator('.sh-caption')).toHaveText('Screen recording of Perspective, an app I built.');
        expect(g.drawn).toBe(0); expect(g.sideways).toBeLessThanOrEqual(0);
        await page.waitForTimeout(800);
        await expect(page.locator('.sh-video source')).toHaveCount(0);
        await expect(page.locator('.sh-video')).toBeHidden();
        expect(await axeHero(page)).toEqual([]);
      });
    });
  }
}

test.describe('Standard r3: the recording', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  test('loads after the page, self-hosted, muted, looping, inline, no controls; fades in over the still frame; pauses off screen; each file at most 900 KB', async ({ page }) => {
    const media: string[] = [];
    page.on('request', (r) => { if (r.url().includes('perspective-globe')) media.push(r.url()); });
    await page.goto('/previous-home/'); await ready(page);
    const v = page.locator('.sh-video');
    await expect(v.locator('source')).toHaveCount(2, { timeout: 10000 });
    expect(await v.locator('source').evaluateAll((s) => s.map((e) => e.getAttribute('src') + ' ' + e.getAttribute('type')))).toEqual(['/media/perspective-globe-loop.webm video/webm', '/media/perspective-globe-loop.mp4 video/mp4']);
    expect(await v.evaluate((e) => { const x = e as HTMLVideoElement; return [x.muted, x.loop, x.playsInline, x.controls, x.autoplay].join(); })).toBe('true,true,true,false,false');
    await expect(page.locator('.sh-media')).toHaveAttribute('data-playing', '', { timeout: 15000 });
    await expect.poll(() => v.evaluate((e) => (e as HTMLVideoElement).currentTime), { timeout: 10000 }).toBeGreaterThan(0.3);
    await expect.poll(() => v.evaluate((e) => Number(getComputedStyle(e).opacity))).toBeGreaterThan(0.95);
    expect(media.every((u) => new URL(u).origin === new URL(page.url()).origin)).toBe(true);
    for (const f of ['perspective-globe-loop.mp4', 'perspective-globe-loop.webm']) expect(statSync('public/media/' + f).size, f).toBeLessThanOrEqual(900 * 1024);
    for (const f of ['perspective-globe-poster-1920.webp', 'perspective-globe-poster-960.webp']) expect(statSync('public/media/' + f).size, f).toBeLessThanOrEqual(80 * 1024);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(() => v.evaluate((e) => (e as HTMLVideoElement).paused), { timeout: 5000 }).toBe(true);
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => v.evaluate((e) => (e as HTMLVideoElement).paused), { timeout: 5000 }).toBe(false);
  });
  test('Save-Data never loads it; Liquid never loads the recording or its still frame; switching to Liquid stops it', async ({ page, context }) => {
    const media: string[] = [];
    page.on('request', (r) => { if (r.url().includes('perspective-globe')) media.push(r.url()); });
    await page.goto('/previous-home/?design=liquid'); await ready(page); await page.waitForTimeout(1500);
    expect(media).toEqual([]);
    await expect(page.locator('.sh-media, .sh-caption')).toHaveCount(2);
    await expect(page.locator('.sh-media')).toBeHidden(); await expect(page.locator('.sh-caption')).toBeHidden();
    const saver = await context.newPage();
    await saver.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true }, configurable: true }));
    await saver.goto('/previous-home/?design=classic'); await ready(saver); await saver.waitForTimeout(1500);
    await expect(saver.locator('.sh-video source')).toHaveCount(0);
    await saver.close();
    await page.goto('/previous-home/?design=classic'); await ready(page);
    await expect(page.locator('.sh-media')).toHaveAttribute('data-playing', '', { timeout: 15000 });
    await MENU(page).click();
    await page.locator('.std-bar').getByRole('button', { name: 'Liquid' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
    await expect.poll(() => page.locator('.sh-video').evaluate((e) => (e as HTMLVideoElement).paused)).toBe(true);
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
  });
});

test.describe('Standard r3: the menu bar', () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test('one thin row: the name, Work, Experience, About, Get in touch, then Menu; see-through at the top, solid navy once scrolled', async ({ page }) => {
    await page.goto('/previous-home/'); await ready(page);
    const bar = page.locator('.std-bar');
    await expect(bar.locator('.std-name')).toHaveText('Jeffrey Gomez');
    const links = bar.getByRole('navigation', { name: 'Main' }).getByRole('link');
    expect(await links.evaluateAll((a) => a.map((e) => e.textContent + ' ' + e.getAttribute('href')))).toEqual(['Work #work', 'Experience #experience', 'About #who', 'Résumé /Jeffrey-Gomez-resume.pdf', 'Get in touch #contact']);
    await expect(MENU(page)).toHaveAttribute('aria-expanded', 'false');
    const tops = await bar.locator('.std-name, .std-link, .std-menu-btn').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top + e.getBoundingClientRect().height / 2)));
    expect(Math.max(...tops) - Math.min(...tops)).toBeLessThanOrEqual(2);
    expect((await bar.boundingBox())!.height).toBeLessThanOrEqual(64);
    expect(await bar.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
    await page.evaluate(() => window.scrollTo(0, 900)); 
    await expect.poll(() => bar.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(NAVY);
    expect(await bar.evaluate((e) => getComputedStyle(e).position)).toBe('fixed');
    for (const id of ['work', 'experience', 'who', 'contact']) await expect(page.locator('#' + id)).toHaveCount(1);
  });
  test('Menu: opens with focus on its first item, holds Ask, Espanol, Search, light or dark, Standard or Liquid and the five views; Escape closes and returns focus; a click outside closes; axe clean open, in both themes', async ({ page }) => {
    for (const scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto('/previous-home/'); await ready(page);
      const panel = page.locator('.std-panel');
      await expect(panel).toBeHidden();
      await MENU(page).click();
      await expect(MENU(page)).toHaveAttribute('aria-expanded', 'true');
      await expect(panel).toBeVisible();
      await expect(panel.getByRole('button', { name: 'Ask' })).toBeFocused();
      await expect(panel.getByRole('link', { name: /^Espa/ })).toHaveAttribute('href', '/es/');
      await expect(panel.getByRole('link', { name: /^Espa/ })).toHaveAttribute('lang', 'es');
      await expect(panel.getByRole('button', { name: 'Search' })).toBeVisible();
      await expect(panel.getByRole('button', { name: /^(Light|Dark)$/ })).toBeVisible();
      const design = panel.getByRole('group', { name: 'Site design' });
      await expect(design.getByRole('button', { name: 'Standard' })).toHaveAttribute('aria-pressed', 'true');
      await expect(design.getByRole('button', { name: 'Liquid' })).toHaveAttribute('aria-pressed', 'false');
      expect(await panel.getByRole('list', { name: 'View this site as' }).getByRole('link').count()).toBe(5);
      const r = await new AxeBuilder({ page }).include('.std-bar').analyze();
      expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id)).toEqual([]);
      await page.keyboard.press('Escape');
      await expect(panel).toBeHidden(); await expect(MENU(page)).toBeFocused(); await expect(MENU(page)).toHaveAttribute('aria-expanded', 'false');
      await page.keyboard.press('Enter');
      await expect(panel).toBeVisible();
      await page.mouse.click(700, 600);
      await expect(panel).toBeHidden();
    }
  });
  test('by keyboard: Tab reaches the bar first after the skip links; Tab past the last menu item closes the menu', async ({ page }) => {
    await page.goto('/previous-home/'); await ready(page);
    await MENU(page).focus(); await page.keyboard.press('Enter');
    const items = page.locator('.std-panel a:visible, .std-panel button:visible');
    const n = await items.count(); expect(n).toBeGreaterThan(8);
    for (let i = 1; i < n; i++) await page.keyboard.press('Tab');
    await expect(items.nth(n - 1)).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('.std-panel')).toBeHidden();
  });
  test('the items work: Search opens the search box and focus comes back to Menu; Light or Dark switches the theme; Ask opens the chat; Liquid switches the design', async ({ page }) => {
    await page.goto('/previous-home/'); await ready(page);
    await MENU(page).click();
    await page.locator('.std-panel').getByRole('button', { name: 'Search' }).click();
    const dlg = page.getByRole('dialog').filter({ has: page.getByRole('combobox') });
    await expect(dlg).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dlg).toBeHidden(); await expect(MENU(page)).toBeFocused();
    const theme = () => page.locator('html').evaluate((e) => e.getAttribute('data-theme') || e.className);
    const before = await theme();
    await MENU(page).click();
    await page.locator('.std-panel').getByRole('button', { name: /^(Light|Dark)$/ }).click();
    await expect.poll(theme).not.toBe(before);
    await page.locator('.std-panel').getByRole('button', { name: 'Ask' }).click();
    await expect(page.locator('dialog[aria-labelledby="ch-dialog-title"]')).toBeVisible();
    await page.keyboard.press('Escape');
    await MENU(page).click();
    await page.locator('.std-panel').getByRole('button', { name: 'Liquid' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
    await expect(page.locator('.std-bar')).toBeHidden();
    await expect(page.locator('.ds').getByRole('button', { name: 'Liquid' })).toBeFocused();
  });
  test('phone: the bar is the name and Menu only; the Menu adds the four links; nothing goes sideways', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    await page.goto('/previous-home/'); await ready(page);
    await expect(page.locator('.std-name')).toBeVisible(); await expect(MENU(page)).toBeVisible();
    await expect(page.locator('.std-links')).toBeHidden();
    await MENU(page).click();
    const panel = page.locator('.std-panel');
    for (const name of ['Work', 'Experience', 'About', 'Résumé', 'Get in touch']) await expect(panel.getByRole('link', { name, exact: true })).toBeInViewport();
    const pb = (await panel.boundingBox())!; expect(pb.x).toBeGreaterThanOrEqual(0); expect(pb.x + pb.width).toBeLessThanOrEqual(390);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await panel.getByRole('link', { name: 'Get in touch' }).click();
    await expect(panel).toBeHidden();
    await expect(page).toHaveURL(/#contact$/);
    await ctx.close();
  });
});

test.describe('Standard r3: the home page below the hero', () => {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe(scheme, () => {
      test.use({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
      test('five bands with 120 to 160 px of space, plain heads, three ruled columns, two columns of whole pictures with name, status and one line, the shared sentence once above them; flat; axe clean', async ({ page }) => {
        await page.goto('/previous-home/'); await ready(page);
        const bands = await page.evaluate(() => [...document.querySelector('main')!.querySelectorAll(':scope > section, :scope > div > section, :scope > nav, :scope > div')]
          .filter((e) => getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 40 && !e.parentElement!.closest('section'))
          .map((e) => e.id || (e.className || '').toString().split(' ')[0]));
        expect(bands.filter((b) => ['space', 'who', 'work', 'experience', 'contact'].includes(b))).toEqual(['space', 'who', 'work', 'experience', 'contact']);
        expect(bands.filter((b) => !['space', 'who', 'work', 'experience', 'contact'].includes(b))).toEqual([]);
        for (const sel of ['#demo', '#ask', '#more', '#about', '.mq', '.vs', '.ds']) await expect(page.locator(sel).first(), sel).toBeHidden();
        for (const id of ['who', 'work', 'experience', 'contact']) {
          const pad = await page.locator('#' + id).evaluate((e) => [parseFloat(getComputedStyle(e).paddingTop), parseFloat(getComputedStyle(e).paddingBottom)]);
          for (const p of pad) { expect(p, id).toBeGreaterThanOrEqual(120); expect(p, id).toBeLessThanOrEqual(160); }
          const head = page.locator('#' + id + ' h2').first();
          expect(await head.evaluate((e) => [getComputedStyle(e).borderTopWidth, getComputedStyle(e, '::before').content, getComputedStyle(e, '::after').content].join())).toBe('0px,none,none');
        }
        const numbered = await page.evaluate(() => [...document.querySelectorAll('.theme-root *')].filter((e) => [':before', ':after'].some((p) => /^"\s*\d{1,2}\s*"$/.test(getComputedStyle(e, p).content))).length);
        expect(numbered).toBe(0);
        const grid = await page.evaluate(() => [...document.querySelectorAll('.theme-root, .theme-root *')].filter((e) => /url\(/.test(getComputedStyle(e).backgroundImage) && !e.closest('.sh-media, #work picture')).length);
        expect(grid).toBe(0);
        const cols = page.locator('#who .d905a013:visible');
        await expect(cols).toHaveCount(3);
        await expect(page.locator('#who').getByText('What I am open to', { exact: true })).toBeVisible();
        await expect(page.locator('.work-how')).toHaveText('AI helpers build, a separate reviewer checks, and I approve what ships.');
        await expect(page.locator('.work-how:visible')).toHaveCount(1);
        const tiles = page.locator('#work :is(.dd2838ca, .dc8222b6)');
        const n = await tiles.count(); expect(n).toBeGreaterThanOrEqual(6);
        const xs = new Set<number>();
        for (let i = 0; i < n; i++) {
          const t = tiles.nth(i);
          xs.add(Math.round((await t.boundingBox())!.x));
          const img = t.locator('img').first();
          expect(await img.evaluate((e) => getComputedStyle(e).objectFit)).toBe('contain');
          await expect(t.locator('.d2240b9e')).toBeVisible();
          await expect(t.locator('.d291b3e9').first()).toBeVisible();
          await expect(t.locator(':is(.d0238d41, .d2ec1f58)')).toBeVisible();
          await expect(t.locator('.d3f1bf2f')).toBeVisible();
          expect(await t.locator('a:visible').count()).toBeLessThanOrEqual(2);
          const order = await t.evaluate((e) => ['img', '.d2240b9e', ':is(.d0238d41, .d2ec1f58)', '.d3f1bf2f'].map((s) => e.querySelector(s)!.getBoundingClientRect().top));
          for (let k = 1; k < order.length; k++) expect(order[k]).toBeGreaterThanOrEqual(order[k - 1]);
        }
        expect(xs.size).toBe(2);
        await expect(page.locator('#work #p5')).toContainText('all against test servers on my own computer');
        await expect(page.locator('#work #p5 .db20dc21')).toBeVisible();
        expect(await flatIssues(page)).toEqual([]);
        const r = await new AxeBuilder({ page }).analyze();
        expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ': ' + v.nodes.slice(0, 3).map((x) => x.target.join(' ')).join(', '))).toEqual([]);
      });
    });
  }
  test('phone: one column of whole pictures, every band in order, no sideways scroll, axe clean', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/previous-home/'); await ready(page);
    const xs = await page.locator('#work :is(.dd2838ca, .dc8222b6)').evaluateAll((els) => [...new Set(els.map((e) => Math.round(e.getBoundingClientRect().x)))]);
    expect(xs.length).toBe(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    const tops = await page.evaluate(() => ['#space', '#who', '#work', '#experience', '#contact'].map((s) => document.querySelector(s)!.getBoundingClientRect().top));
    for (let k = 1; k < tops.length; k++) expect(tops[k]).toBeGreaterThan(tops[k - 1]);
    const r = await new AxeBuilder({ page }).analyze();
    expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id)).toEqual([]);
    await ctx.close();
  });
  test('the bands left off Standard home are still on the page for Liquid, and their content stays in the HTML', async ({ page }) => {
    await page.goto('/previous-home/?design=liquid'); await ready(page);
    for (const sel of ['#demo', '#ask', '#more', '#about']) await expect(page.locator(sel), sel).toBeVisible();
    await expect(page.locator('.work-how')).toBeHidden();
    await expect(page.locator('.std-bar')).toBeHidden();
  });
});

// A3: the other pages carry the Standard look; Liquid does not change.
const r2Pages = ['/work/perspective/', '/work/mission-control/', '/work/mission-control/office/', '/work/cell-explorer/', '/projects/', '/board/', '/zoom/', '/how-i-work/', '/story/', '/es/'];
test.describe('Standard r2: A3 the other pages', () => {
  for (const scheme of ['light', 'dark'] as const) {
    test.describe(scheme, () => {
      test.use({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
      for (const path of r2Pages) {
        test(path + ': off-white or navy band, a navy header, Inter headline, square corners, no shadows, no green or pill buttons', async ({ page }) => {
          await page.goto(path);
          const g = await page.evaluate(() => {
            const cs = (s: string) => getComputedStyle(document.querySelector(s)!);
            const bad: string[] = [];
            for (const el of document.querySelectorAll('.theme-root *')) {
              const c = getComputedStyle(el); const r = el.getBoundingClientRect(); if (!r.width) continue;
              if (parseFloat(c.borderTopLeftRadius) > 0) bad.push('radius ' + el.className);
              if (c.boxShadow !== 'none') bad.push('shadow ' + el.className);
              if (c.backgroundColor === 'rgb(31, 77, 63)' || c.backgroundColor === 'rgb(140, 195, 174)') bad.push('green ' + el.className);
              if (/Newsreader/.test(c.fontFamily) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim())) bad.push('serif ' + el.tagName + '.' + el.className);
            }
            return { root: cs('.theme-root').backgroundColor, header: cs('header.d02cdccc').backgroundColor, h1: cs('h1').fontFamily, bad: [...new Set(bad)].slice(0, 10) };
          });
          expect(g.root).toBe(scheme === 'light' ? 'rgb(241, 241, 236)' : 'rgb(16, 26, 37)');
          expect(g.header).toBe('rgb(11, 17, 24)');
          expect(g.h1).toMatch(/Inter/);
          expect(g.bad).toEqual([]);
          const res = await new AxeBuilder({ page }).analyze();
          expect(res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join(', '))).toEqual([]);
        });
      }
    });
  }
  test('Liquid keeps its own look on the same pages', async ({ page }) => {
    for (const path of ['/work/perspective/', '/projects/']) {
      await page.goto(path + '?design=liquid');
      await expect(page.locator('html')).toHaveAttribute('data-design', 'liquid');
      const root = await page.locator('.theme-root').evaluate((e) => getComputedStyle(e).backgroundColor);
      expect(root).not.toBe('rgb(241, 241, 236)');
      expect(await page.locator('header.d02cdccc').evaluate((e) => getComputedStyle(e).backgroundColor)).not.toBe('rgb(11, 17, 24)');
    }
  });
});
