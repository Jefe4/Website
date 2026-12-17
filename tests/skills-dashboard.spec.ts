import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Selected Work explorer and Experience skills dashboard (17 Dec 2026).
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const serious = async (page: import('@playwright/test').Page, sel: string) => {
  const r = await new AxeBuilder({ page }).include(sel).withTags(TAGS).analyze();
  return r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + ' ' + v.nodes[0]?.target.join(' '));
};

test.describe('Selected work: See all 40', () => {
  test('top 8 by default; See all opens every project with filters, list view and planned items', async ({ page }) => {
    await page.goto('/');
    const all = page.locator('#sw-all');
    await expect(all).toBeHidden();
    const see = page.locator('[data-sw-see]');
    await expect(see).toHaveAttribute('aria-expanded', 'false');
    await see.click();
    await expect(all).toBeVisible();
    await expect(see).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.sw-card:visible')).toHaveCount(45);
    await expect(page.locator('.sw-card.sw-planned')).toHaveCount(5);
    await expect(page.locator('.sw-card.sw-planned .sw-badge-planned').first()).toHaveText(/In progress · planned/);
    await expect(page.locator('.sw-card[data-top="1"]')).toHaveCount(8);
    await expect(page.locator('.sw-count')).toContainText('40 of 40');
    await page.locator('.sw-chip[data-kind="status"][data-value="Live"]').click();
    const live = await page.locator('.sw-card:visible').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.status));
    expect(live.length).toBeGreaterThan(0);
    expect(new Set(live)).toEqual(new Set(['Live']));
    await page.locator('.sw-chip[data-kind="status"][data-value=""]').click();
    await page.locator('.sw-chip[data-kind="field"][data-value="Engineering (planned)"]').click();
    await expect(page.locator('.sw-card:visible')).toHaveCount(5);
    await page.locator('.sw-chip[data-kind="field"][data-value=""]').click();
    await page.locator('#sw-q').fill('watchtower');
    await expect(page.locator('.sw-card:visible')).toHaveCount(1);
    await page.locator('#sw-q').fill('zzzz-nothing');
    await expect(page.locator('.sw-empty')).toBeVisible();
    await page.locator('#sw-q').fill('');
    await page.getByRole('button', { name: 'List' }).click();
    await expect(page.locator('.sw-grid')).toHaveAttribute('data-view', 'list');
    await page.locator('[data-sw-top]').click();
    await expect(all).toBeHidden();
    await expect(see).toBeFocused();
  });
  test('without JavaScript the button is a link to the projects page', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('[data-sw-see]')).toHaveAttribute('href', '/projects/');
    await ctx.close();
  });
});

test.describe('Experience: skills dashboard', () => {
  test('keyboard: Enter pins the popover and focuses it, Esc closes and returns focus; Space works too', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const skill = page.locator('.sd-name[data-skill="component"]');
    await skill.focus();
    await page.keyboard.press('Enter');
    const pop = page.locator('#sd-pop');
    await expect(pop).toBeVisible();
    await expect(skill).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#sd-pop .sd-close')).toBeFocused();
    await expect(page.locator('#sd-pop-h')).toHaveText('Server component replacement');
    await page.keyboard.press('Escape');
    await expect(pop).toBeHidden();
    await expect(skill).toBeFocused();
    await expect(skill).toHaveAttribute('aria-expanded', 'false');
    await page.keyboard.press('Space');
    await expect(pop).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(pop).toBeHidden();
  });
  test('mouse: hover previews, click pins, outside click closes', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const skill = page.locator('.sd-name').nth(1);
    await skill.hover();
    const pop = page.locator('#sd-pop');
    await expect(pop).toBeVisible();
    await expect(pop).not.toHaveClass(/is-pinned/);
    await skill.click();
    await expect(pop).toHaveClass(/is-pinned/);
    await page.mouse.move(5, 5);
    await page.waitForTimeout(400);
    await expect(pop).toBeVisible();
    await page.mouse.click(5, 450);
    await expect(pop).toBeHidden();
  });
  test('desktop: a folded skill shows where, what I learned and proof names; Details opens the full proof', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const sk = page.locator('#skill-component');
    await expect(sk.locator('.sd-learned, dd').nth(1)).toBeVisible();
    await expect(sk.locator('.sd-proofline')).toBeVisible();
    await expect(sk.locator('.sd-proof')).toBeHidden();
    await expect(sk.locator('.sd-planned')).toBeHidden();
    await sk.locator('.sd-more').click();
    await expect(sk.locator('.sd-more')).toHaveAttribute('aria-expanded', 'true');
    await expect(sk.locator('.sd-proof')).toBeVisible();
    await expect(sk.locator('.sd-planned')).toBeVisible();
    await expect(sk.locator('.sd-proofline')).toBeHidden();
  });
  test('a project in the popover opens it in Selected work', async ({ page }) => {
    await page.goto('/');
    await page.locator('.sd-name[data-skill]').filter({ hasText: 'ESP32 firmware' }).click();
    await page.locator('#sd-pop .sd-show').first().click();
    await expect(page.locator('#sw-all')).toBeVisible();
    await expect(page.locator('.sw-card.sw-hl')).toHaveCount(1);
    await expect(page.locator('.sw-card.sw-hl')).toBeFocused();
  });
  test('phone: details fold until tapped; the popover is a bottom sheet; no sideways scroll', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    await page.goto('/');
    const first = page.locator('.sd-skill').first();
    await expect(first.locator('.sd-body')).toBeHidden();
    const more = first.locator('.sd-more');
    await expect(more).toHaveAttribute('aria-expanded', 'false');
    await more.tap();
    await expect(first.locator('.sd-body')).toBeVisible();
    await expect(more).toHaveAttribute('aria-expanded', 'true');
    await first.locator('.sd-name').tap();
    const pop = page.locator('#sd-pop');
    await expect(pop).toHaveClass(/sd-sheet/);
    const box = await pop.boundingBox();
    expect(box!.width).toBeLessThanOrEqual(390);
    await page.locator('#sd-pop .sd-close').tap();
    await expect(pop).toBeHidden();
    await page.locator('[data-sw-see]').tap();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    await ctx.close();
  });
  test('narrow window with a mouse: hovering does not open the sheet', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.locator('.sd-name').first().hover();
    await page.waitForTimeout(200);
    await expect(page.locator('#sd-pop')).toBeHidden();
    await page.locator('.sd-name').first().click();
    await expect(page.locator('#sd-pop')).toHaveClass(/sd-sheet/);
  });
  test('reduced motion: the popover opens with no animation', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.locator('.sd-name').first().click();
    expect(await page.locator('#sd-pop').evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
  });
  test('DRAFT mockup wording stays off the site', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).not.toContainText('Option shown');
  });
});

for (const width of [1440, 390]) {
  for (const theme of ['light', 'dark'] as const) {
    test('axe: explorer open and popover open @' + width + ' ' + theme, async ({ page }) => {
      test.setTimeout(60_000);
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      await page.locator('[data-sw-see]').click();
      expect(await serious(page, '#work')).toEqual([]);
      if (width < 700) await page.locator('.sd-skill .sd-more').first().click();
      await page.locator('.sd-name').first().click();
      expect(await serious(page, '#experience')).toEqual([]);
    });
  }
}

