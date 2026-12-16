import { test, expect, type Page } from '@playwright/test';

// Addendum 12: scroll depth cut from one real screenshot (tier 1) and short real clips on project pages.
// Fourth item (optional): mask-only planes. Each plane is its own cut-out file (original pixels, model-made shape).
const CUT = ['board-lab-servo-board', 'board-lab-servo-bench', 'board-lab-servo-panel'];
const DEPTH: [string, string, number, string[]?][] = [
  ['/work/board-lab/', 'board-lab-servo', 3, CUT],
  ['/work/cell-explorer/', 'cell-explorer-animal', 4],
  ['/work/gamecast/', 'gamecast-1', 3],
  ['/work/drone/', 'drone-sim-1', 3],
];
const CLIPS: [string, string][] = [
  ['/work/board-lab/', 'board-lab-servo-clip'],
  ['/work/cell-explorer/', 'cell-explorer-macrophage-clip'],
];

// Mean and max channel difference between two PNG screenshots, decoded in the page.
async function diff(page: Page, a: Buffer, b: Buffer) {
  return page.evaluate(async ([x, y]) => {
    const load = async (s: string) => { const r = await fetch(`data:image/png;base64,${s}`); return createImageBitmap(await r.blob()); };
    const [ia, ib] = [await load(x), await load(y)];
    const px = (im: ImageBitmap) => { const c = new OffscreenCanvas(im.width, im.height); const g = c.getContext('2d')!; g.drawImage(im, 0, 0); return g.getImageData(0, 0, im.width, im.height).data; };
    if (ia.width !== ib.width || ia.height !== ib.height) return { mean: 999, max: 999, off: 1 };
    const [da, db] = [px(ia), px(ib)];
    let sum = 0, max = 0, off = 0;
    for (let i = 0; i < da.length; i += 4) {
      const d = Math.max(Math.abs(da[i] - db[i]), Math.abs(da[i + 1] - db[i + 1]), Math.abs(da[i + 2] - db[i + 2]));
      sum += d; if (d > max) max = d; if (d > 24) off++;
    }
    return { mean: sum / (da.length / 4), max, off: off / (da.length / 4) };
  }, [a.toString('base64'), b.toString('base64')] as const);
}

for (const [route, image, n, cut] of DEPTH) {
  test(`${route}: depth stack uses one real picture, ${n} raised crops, flat at scroll 0`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(route);
    const sec = page.locator('section#depth');
    await expect(sec).toHaveCount(1);
    const layers = sec.locator('.dp-layer');
    await expect(layers).toHaveCount(n);
    await expect(sec.locator('.dp-base')).toHaveAttribute('src', `/assets/${image}-1440.webp`);
    for (const [i, l] of (await layers.all()).entries()) {
      await expect(l).toHaveAttribute('aria-hidden', 'true');
      await expect(l.locator('img')).toHaveAttribute('src', cut ? `/assets/${cut[i]}.webp` : `/assets/${image}-1440.webp`);
      await expect(l.locator('img')).toHaveAttribute('alt', '');
    }
    // At scroll position 0 every plane sits exactly on the pixels it was cut from.
    const moved = await layers.evaluateAll((els) => els.map((e) => getComputedStyle(e).translate).filter((t) => t !== 'none' && t !== '0px' && t !== '0px 0px'));
    expect(moved).toEqual([]);
    // Mid-scroll (picture centred) the planes rise: that is the depth effect.
    await sec.locator('.dp-stage').evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(100);
    const lifted = await layers.evaluateAll((els) => els.map((e) => getComputedStyle(e).translate).filter((t) => t !== 'none' && t !== '0px' && t !== '0px 0px'));
    expect(lifted.length).toBe(n);
    // Every plane shows the same file the base shows (no extra download).
    await page.waitForFunction(() => [...document.querySelectorAll('#depth img')].every((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0));
    const srcs = await sec.locator('img').evaluateAll((els) => [...new Set(els.map((e) => (e as HTMLImageElement).currentSrc))]);
    expect(srcs.length).toBe(cut ? n + 1 : 1);
    if (cut) {
      // Mask-only planes stay small and stay on the capture: each lifts only a few pixels, none leaves the stage.
      const lifts = await layers.evaluateAll((els) => els.map((e) => Math.abs(parseFloat(getComputedStyle(e).translate.split(' ')[1] || '0'))));
      for (const v of lifts) { expect(v).toBeGreaterThan(0); expect(v).toBeLessThanOrEqual(6); }
      const box = await sec.locator('.dp-stage').boundingBox();
      for (const l of await layers.all()) {
        const b = await l.boundingBox();
        expect(b!.x).toBeGreaterThanOrEqual(box!.x - 1); expect(b!.x + b!.width).toBeLessThanOrEqual(box!.x + box!.width + 1);
        expect(b!.y).toBeGreaterThanOrEqual(box!.y - 8); expect(b!.y + b!.height).toBeLessThanOrEqual(box!.y + box!.height + 1);
      }
    }
  });

  test(`${route}: reduced motion shows one static picture that matches the original`, async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(route);
    const stage = page.locator('#depth .dp-stage');
    await stage.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => [...document.querySelectorAll('#depth img')].every((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0));
    const anims = await page.locator('#depth .dp-layer').evaluateAll((els) => els.map((e) => getComputedStyle(e).animationName));
    expect(anims.every((a) => a === 'none')).toBe(true);
    const withLayers = await stage.screenshot();
    await page.addStyleTag({ content: '#depth .dp-layer { visibility: hidden !important; }' });
    const baseOnly = await stage.screenshot();
    const d = await diff(page, withLayers, baseOnly);
    // Crops of the same file match to within 1. Mask-only planes are the lossless original on top of the published lossy base,
    // so they may differ by encoding noise only: a small mean difference, and almost no pixel more than 24 levels off.
    expect(d.mean).toBeLessThan(cut ? 2 : 1);
    expect(d.off).toBeLessThan(cut ? 0.02 : 0.002);
    await ctx.close();
  });
}

for (const [route, clip] of CLIPS) {
  test(`${route}: clip loads only on scroll, plays muted on a loop, pauses off screen`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const media: string[] = [];
    page.on('request', (r) => { if (/\.(webm|mp4)$/.test(r.url())) media.push(r.url()); });
    await page.goto(route);
    const sec = page.locator('section#clip');
    await expect(sec).toHaveCount(1);
    await expect(sec.locator('video')).toHaveCount(0);
    await expect(sec.locator('img.sc-clip-poster')).toHaveAttribute('src', `/media/${clip}-poster-1280.webp`);
    expect(media).toEqual([]);
    await sec.locator('.sc-clip-frame').scrollIntoViewIfNeeded();
    const v = sec.locator('video');
    await expect(v).toHaveCount(1);
    expect(await v.evaluate((e: HTMLVideoElement) => [e.muted, e.loop, e.getAttribute('preload')])).toEqual([true, true, 'none']);
    await expect(v.locator('source')).toHaveCount(2);
    await expect.poll(() => v.evaluate((e: HTMLVideoElement) => !e.paused)).toBe(true);
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => v.evaluate((e: HTMLVideoElement) => e.paused)).toBe(true);
    await sec.locator('.sc-clip-frame').scrollIntoViewIfNeeded();
    await expect.poll(() => v.evaluate((e: HTMLVideoElement) => !e.paused)).toBe(true);
    await sec.getByRole('button', { name: 'Pause' }).click();
    await expect.poll(() => v.evaluate((e: HTMLVideoElement) => e.paused)).toBe(true);
    await expect(sec.getByRole('button', { name: 'Play' })).toBeVisible();
  });

  test(`${route}: reduced motion shows the clip poster only`, async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const media: string[] = [];
    page.on('request', (r) => { if (/\.(webm|mp4)$/.test(r.url())) media.push(r.url()); });
    await page.goto(route);
    const sec = page.locator('section#clip');
    await sec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await expect(sec.locator('video')).toHaveCount(0);
    await expect(sec.locator('img.sc-clip-poster')).toBeVisible();
    await expect(sec.locator('button')).toHaveCount(0);
    expect(media).toEqual([]);
    await ctx.close();
  });
}

test('home and projects pages gain no clips or depth layers', async ({ page }) => {
  for (const route of ['/', '/previous-home/', '/projects/']) {
    await page.goto(route);
    await expect(page.locator('#depth, #clip, .dp-layer')).toHaveCount(0);
    // Standard r3 (13 Dec 2026): the only video on home is Standard's hero recording of Perspective (logged in
    // data/image-provenance.json, tested in tests/space-home.spec.ts); /projects/ has none.
    await expect(page.locator('video:not(.sh-video)')).toHaveCount(0);
    await expect(page.locator('video')).toHaveCount(route === '/previous-home/' ? 1 : 0); // globe home (15 Dec 2026): the recording hero moved to /previous-home/
  }
});
