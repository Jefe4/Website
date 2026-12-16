import { test, expect } from '@playwright/test';
import SCENES from '../data/zoom-scenes.json';

// Home polish (10 Dec 2026): first impression, the zoom view's selection and depth, and demo fixes.

test.describe('home, desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('hero: a drawn globe behind the headline, with no app named in it (r4)', async ({ page }) => {
    await page.goto('/previous-home/') // globe home: the drawn-globe hero is on /previous-home/;
    const hero = page.locator('.sh-hero');
    await expect(hero).toBeVisible();
    // r4: the globe is a decorative backdrop, hidden from screen readers; the headline is the content.
    await expect(hero.locator('canvas.sh-globe')).toHaveCount(1);
    await expect(hero.locator('.sh-globe-box')).toHaveAttribute('aria-hidden', 'true');
    // r4: the hero no longer presents the globe as any app, so it carries no case-study link; those stay in the work grid.
    await expect(hero.locator('a[href*="perspective"], a[href*="watchtower"]')).toHaveCount(0);
    await expect(page.locator('#work a[href="/work/perspective/"]').first()).toHaveAttribute('href', '/work/perspective/');
    await expect(page.locator('.d09ac255')).toHaveCount(0);
  });

  test('screenshot frames are solid, not dashed, and the jump list reaches all eight projects', async ({ page }) => {
    await page.goto('/');
    for (const sel of ['.d40eaa52', '.de0f1b89']) {
      expect(await page.locator(sel).first().evaluate((el) => getComputedStyle(el).borderTopStyle), sel).toBe('solid');
    }
    await page.goto('/?design=liquid'); // Standard r3: the jump list is on Liquid's home
    const jump = page.getByRole('navigation', { name: 'Projects' });
    await expect(jump.getByRole('link', { name: '08 Commute' })).toHaveAttribute('href', '#p8');
    await expect(page.locator('#p8')).toHaveCount(1);
  });

  test('the eighth card sits in two columns instead of stretching alone (Liquid); in Standard (r3) it is one of two equal columns: whole picture, label, name', async ({ page }) => {
    await page.goto('/');
    {
      const row = page.locator('#p8');
      await row.scrollIntoViewIfNeeded();
      // measured in one pass, so a smooth scroll still settling cannot skew one box against another
      const { pic, title, label, p7, p8 } = await page.evaluate(() => {
        const r = (s: string) => document.querySelector(s)!.getBoundingClientRect();
        return { pic: r('#p8 .de0f1b89'), title: r('#p8 h3'), label: r('#p8 .d2240b9e'), p7: r('#p7'), p8: r('#p8') };
      });
      await expect(row.getByRole('heading', { name: 'Commute' })).toBeVisible();
      // Standard r3: two equal columns; each tile is the whole picture, then the label, then the name
      expect(Math.abs(p8.width - p7.width)).toBeLessThan(2);
      expect(Math.abs(label.x - pic.x)).toBeLessThan(2); expect(label.y).toBeGreaterThanOrEqual(pic.y + pic.height - 1);
      expect(title.y).toBeGreaterThanOrEqual(label.y + label.height - 1);
      expect(pic.width).toBeGreaterThan(400);
    }
    await page.goto('/?design=liquid');
    const card = page.locator('#p8');
    await card.scrollIntoViewIfNeeded();
    const pic = (await card.locator('.de0f1b89').boundingBox())!;
    const title = (await card.getByRole('heading', { name: 'Commute' }).boundingBox())!;
    expect(title.x).toBeGreaterThan(pic.x + pic.width);
  });
});

test.describe('home, phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test('the headline is on the first screen and nothing scrolls sideways', async ({ page }) => {
    await page.goto('/');
    const h1 = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
    expect(h1.y + h1.height).toBeLessThan(600);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    // Standard r3: on a phone the menu bar is the name and Menu; Get in touch is inside the Menu
    await expect(page.locator('.std-bar').getByRole('button', { name: 'Menu' })).toBeInViewport();
    await page.locator('.std-bar').getByRole('button', { name: 'Menu' }).click();
    await expect(page.locator('.std-bar').getByRole('link', { name: 'Get in touch' })).toBeInViewport();
  });

  test('"Ask about Jeffrey" is a compact round button with the same name', async ({ page }) => {
    await page.goto('/');
    const fab = page.getByRole('button', { name: 'Ask about Jeffrey' });
    await expect(fab).toHaveClass(/is-compact/);
    expect((await fab.boundingBox())!.width).toBeLessThanOrEqual(56);
  });

  test('tours show the screenshot before the list of steps', async ({ page }) => {
    for (const route of ['/work/perspective/', '/work/novum/']) {
      await page.goto(route);
      const pic = (await page.locator('.da772d47 > .de7ea249').boundingBox())!;
      const list = (await page.locator('.da772d47 > .d778ee7f').boundingBox())!;
      expect(pic.y, route).toBeLessThan(list.y);
    }
  });
});

test('desktop: "Ask about Jeffrey" is a full pill at the top and turns compact after scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const fab = page.getByRole('button', { name: 'Ask about Jeffrey' });
  await expect(fab).not.toHaveClass(/is-compact/);
  await page.evaluate(() => window.scrollTo(0, 2000));
  await expect(fab).toHaveClass(/is-compact/);
});

test('the low-resolution drone clip is not stretched past 1.5x', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/work/drone/');
  const clip = page.locator('.sc-clip--small');
  await expect(clip).toHaveCount(1);
  expect((await clip.boundingBox())!.width).toBeLessThanOrEqual(720);
});

test.describe('zoom', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });

  test('all six scenes are real captures with no drawn illustrations, and "Read about" opens each case study', async ({ page }) => {
    await page.goto('/zoom/');
    await expect(page.locator('.zm-scene')).toHaveCount(6);
    await expect(page.locator('.zm-scene svg')).toHaveCount(0);
    await expect(page.getByText('Illustration', { exact: true })).toHaveCount(0);
    const read = page.getByRole('link', { name: /^Read about / });
    const status = page.getByText(/^Project \d of 6$/);
    for (let i = 0; i < 6; i++) {
      await expect(status).toHaveText('Project ' + (i + 1) + ' of 6', { timeout: 3000 });
      await expect(read).toHaveAttribute('href', SCENES[i].href);
      await page.getByRole('button', { name: 'Zoom in →' }).click();
    }
    await expect(status).toHaveText('Project 1 of 6', { timeout: 3000 });
  });

  test('the next-project target sits inside the picture, is labelled, and zooms when selected', async ({ page }) => {
    await page.goto('/zoom/');
    const target = page.getByRole('button', { name: 'Zoom into Watchtower' });
    await expect(target).toBeVisible();
    await expect(target.locator('.zm-tag')).toHaveText('Zoom into Watchtower');
    const t = (await target.boundingBox())!;
    const pic = (await page.locator('[data-zm-scene="0"] .zm-frame').boundingBox())!;
    expect(t.x).toBeGreaterThanOrEqual(pic.x - 1);
    expect(t.x + t.width).toBeLessThanOrEqual(pic.x + pic.width + 1);
    expect(t.y).toBeGreaterThanOrEqual(pic.y - 1);
    expect(t.y + t.height).toBeLessThanOrEqual(pic.y + pic.height + 1);
    // the preview of the next scene fills the target exactly
    const prev = (await page.locator('[data-zm-scene="1"]').boundingBox())!;
    expect(Math.abs(prev.x - t.x)).toBeLessThan(2);
    expect(Math.abs(prev.width - t.width)).toBeLessThan(2);
    await target.click();
    await expect(page.getByText(/^Project \d of 6$/)).toHaveText('Project 2 of 6', { timeout: 3000 });
    await expect(page.getByRole('button', { name: 'Zoom into PenTesting' })).toBeVisible();
  });

  test('the depth plane is the subject cut from the same capture and lifts only while zooming', async ({ page }) => {
    await page.goto('/zoom/');
    const plane = page.locator('[data-zm-scene="0"] .zm-plane');
    await expect(plane).toHaveCount(1, { timeout: 5000 });
    await expect.poll(() => plane.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(SCENES[0].plane.w);
    expect(await plane.evaluate((el) => getComputedStyle(el).opacity)).toBe('0');
    await page.getByRole('button', { name: 'Zoom in →' }).click();
    await expect(plane).toHaveClass(/zm-plane--lift/);
    expect(await plane.getAttribute('aria-hidden')).toBe('true');
  });

  test('every plane lies inside its picture and its file is served', async ({ page, request }) => {
    for (const s of SCENES) {
      expect(s.plane.x + s.plane.w, s.name).toBeLessThanOrEqual(s.width);
      expect(s.plane.y + s.plane.h, s.name).toBeLessThanOrEqual(s.height);
      expect((await request.get('/assets/' + s.plane.file)).status(), s.plane.file).toBe(200);
    }
    await page.goto('/zoom/');
  });
});

test.describe('zoom, phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test('the stage is portrait, the project name is readable and the target is inside the stage', async ({ page }) => {
    await page.goto('/zoom/');
    const stage = (await page.locator('.zm-stage').boundingBox())!;
    expect(stage.height).toBeGreaterThan(stage.width);
    const size = await page.locator('[data-zm-scene="0"] h2').evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(28);
    const t = (await page.getByRole('button', { name: 'Zoom into Watchtower' }).boundingBox())!;
    expect(t.y + t.height).toBeLessThanOrEqual(stage.y + stage.height);
    expect(t.x + t.width).toBeLessThanOrEqual(stage.x + stage.width);
  });
});

test('reduced motion: zoom changes scene without lift, ring or scaling', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('/zoom/');
  expect(await page.locator('.zm-target').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  await page.getByRole('button', { name: 'Zoom in →' }).click();
  await expect(page.getByText(/^Project \d of 6$/)).toHaveText('Project 2 of 6', { timeout: 300 });
  await expect(page.locator('.zm-plane--lift')).toHaveCount(0);
  await ctx.close();
});

test('board: PenTesting and Quantum lab show their real captures, not drawn illustrations', async ({ page }) => {
  await page.goto('/board/');
  await expect(page.locator('main svg.db81cc42')).toHaveCount(0);
  for (const name of ['pt-terminal-poster', 'quantum-lab-circuit']) {
    const img = page.locator('img[src="/assets/' + name + '-1440.webp"]').first();
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth), name).toBeGreaterThan(0);
  }
});
