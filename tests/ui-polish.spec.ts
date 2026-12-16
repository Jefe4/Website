import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// RES-10: UI polish pass. Motion is CSS plus one tiny pointer script; every piece must be off with prefers-reduced-motion,
// the marquee must be pausable, and nothing may add a request or a horizontal scrollbar.
const anim = (page: import('@playwright/test').Page, sel: string) =>
  page.locator(sel).first().evaluate((el) => getComputedStyle(el).animationName);

test.describe('motion on', () => {
  test.use({ reducedMotion: 'no-preference', viewport: { width: 1440, height: 900 } });

  test('home: hero entrance, glow, featured capture and the marquee are animated', async ({ page }) => {
    await page.goto('/previous-home/') // globe home: the hero entrance is on /previous-home/;
    // Space home (11 Dec 2026): the hero is a drawn globe pinned through five scroll steps; its script starts after load.
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-ready', '');
    // Standard (11 Dec 2026, engineering look): the Standard hero is a flat drawing, never pinned; Liquid keeps the pinned hero.
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'stacked');
    expect(await anim(page, '.mq-track')).toBe('mq-scroll');
    await page.goto('/previous-home/?design=liquid');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-ready', '');
    await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-mode', 'pinned');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Software you can step inside.');
  });

  test('home: the marquee lists real skills, hides its loop copy from assistive tech, and can be paused', async ({ page }) => {
    await page.goto('/?design=liquid'); // Standard r3: the marquee is on Liquid's home
    const lists = page.locator('.mq-list');
    await expect(lists).toHaveCount(2);
    await expect(lists.nth(0)).toContainText('Python');
    await expect(lists.nth(1)).toHaveAttribute('aria-hidden', 'true');
    await expect(lists.nth(0)).toHaveAttribute('aria-label', /Skills, by number of projects/);
    const btn = page.getByRole('button', { name: 'Pause motion' });
    await btn.click();
    await expect(page.getByRole('button', { name: 'Play motion' })).toHaveAttribute('aria-pressed', 'true');
    expect(await page.locator('.mq-track').evaluate((el) => getComputedStyle(el).animationPlayState)).toBe('paused');
    await page.getByRole('button', { name: 'Play motion' }).click();
    expect(await page.locator('.mq-track').evaluate((el) => getComputedStyle(el).animationPlayState)).toBe('running');
  });

  test('/projects: cards reveal on scroll and end fully visible; hover lifts a card and the light follows the pointer', async ({ page }) => {
    await page.goto('/projects/');
    const card = page.locator('article.pf-card').nth(4);
    expect(await card.evaluate((el) => getComputedStyle(el).getPropertyValue('animation-timeline'))).toMatch(/view/);
    await card.scrollIntoViewIfNeeded();
    await expect.poll(() => card.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
    const box = (await card.boundingBox())!;
    await page.mouse.move(box.x + 60, box.y + 80);
    await page.mouse.move(box.x + 90, box.y + 120);
    await expect.poll(() => card.evaluate((el) => el.style.getPropertyValue('--mx'))).toMatch(/^\d+px$/);
    await expect.poll(() => card.evaluate((el) => getComputedStyle(el).translate)).toMatch(/-4px/);
  });
});

test.describe('prefers-reduced-motion: reduce', () => {
  test.use({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });

  test('home: no animation or transition is running, the marquee is a plain wrapped list, content is in its final state', async ({ page }) => {
    await page.goto('/previous-home/') // globe home: the hero entrance is on /previous-home/;
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    for (const sel of ['.sh-arrive', '.sh-title', '.mq-track', '.dd2838ca', '.d37e7acc .d905a013']) {
      expect(await anim(page, sel), sel).toBe('none');
      expect(await page.locator(sel).first().evaluate((el) => getComputedStyle(el).transitionDuration), sel).toMatch(/^0s(, 0s)*$/);
    }
    await expect(page.locator('.mq-list[aria-hidden="true"]')).toBeHidden();
    await expect(page.getByRole('button', { name: /motion/ })).toBeHidden();
    expect(await page.locator('.mq-list').first().evaluate((el) => getComputedStyle(el).flexWrap)).toBe('wrap');
    for (const sel of ['.sh-title', '.dd2838ca', '.d37e7acc .d905a013']) {
      expect(await page.locator(sel).first().evaluate((el) => getComputedStyle(el).opacity), sel).toBe('1');
    }
  });

  test('/projects: cards are visible with no animation and do not lift on hover', async ({ page }) => {
    await page.goto('/projects/');
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    const card = page.locator('article.pf-card').nth(4);
    expect(await card.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
    await card.scrollIntoViewIfNeeded();
    const box = (await card.boundingBox())!;
    await page.mouse.move(box.x + 60, box.y + 80);
    await page.mouse.move(box.x + 90, box.y + 120);
    await page.waitForTimeout(150);
    expect(await card.evaluate((el) => el.style.getPropertyValue('--mx'))).toBe('');
    expect(await card.evaluate((el) => getComputedStyle(el).translate)).not.toMatch(/-4px/);
  });

  for (const theme of ['light', 'dark'] as const) {
    for (const route of ['/', '/projects/']) {
      test(`axe ${route} ${theme} with reduced motion (every card in its finished state)`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
        await page.goto(route);
        const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
        expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
      });
    }
  }
});

test('home and /projects: same-origin requests only, no horizontal scroll at 390', async ({ page }) => {
  const bad: string[] = [];
  page.on('request', (r) => { const u = r.url(); if (!/^(http:\/\/(127\.0\.0\.1|localhost)|data:|blob:)/.test(u)) bad.push(u); });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ['/', '/projects/']) {
    await page.goto(route, { waitUntil: 'networkidle' });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), route).toBe(true);
  }
  expect(bad).toEqual([]);
});
