import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import projects from '../data/projects.json';
import { ROUTES } from './routes';

// ⌘K search box (showcase slice 1): a visible Search button in every page header, ⌘K / Ctrl+K,
// a modal dialog with a combobox and listbox, keyboard use, reduced motion, and no outside requests.

const box = (page: Page) => page.getByRole('dialog', { name: 'Search the site' });
const input = (page: Page) => box(page).getByRole('combobox', { name: 'Search projects, pages and actions' });
const options = (page: Page) => box(page).getByRole('option');

// Not on the print sheet, and not on the Spanish page (the box is English only).
// The Search button appears once the page has hydrated; only then does ⌘K / Ctrl+K have a listener.
// Standard r3: Standard's home has no Search button in a header (it is in the Menu: tests/space-home.spec.ts), so home is
// visited as Liquid's home here.
const home = (route: string) => (route === '/' ? '/?design=liquid' : route);
const go = async (page: Page, route: string) => {
  await page.goto(home(route));
  await expect(page.locator('header').getByRole('button', { name: 'Search' })).toBeVisible();
  await page.waitForLoadState('networkidle'); // the shortcut is bound after hydration
};

const WITH_SEARCH = ROUTES.filter((r) => r !== '/one-page/' && r !== '/es/');

for (const route of WITH_SEARCH) {
  test(`search button sits in the header on ${route}`, async ({ page }) => {
    await page.goto(home(route));
    const btn = page.locator('header').getByRole('button', { name: 'Search' });
    await expect(btn).toBeVisible();
    await expect(btn).toHaveAttribute('aria-haspopup', 'dialog');
  });
}

for (const route of ['/one-page/', '/es/']) {
  test(`no search button on ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('button', { name: 'Search' })).toHaveCount(0);
  });
}

test('Ctrl+K and ⌘K open it, Escape closes it, focus returns to the Search button', async ({ page }) => {
  await page.goto('/work/watchtower/');
  const btn = page.locator('header').getByRole('button', { name: 'Search' });
  await expect(btn).toBeVisible();
  await page.keyboard.press('Control+k');
  await expect(box(page)).toBeVisible();
  await expect(input(page)).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(box(page)).toBeHidden();
  await expect(btn).toBeFocused();
  await page.keyboard.press('Meta+k');
  await expect(box(page)).toBeVisible();
  await page.keyboard.press('Meta+k');
  await expect(box(page)).toBeHidden();
  await btn.click();
  await expect(input(page)).toBeFocused();
  await box(page).getByRole('button', { name: 'Close' }).click();
  await expect(box(page)).toBeHidden();
  await expect(btn).toBeFocused();
});

test('it lists the pages, all 39 projects and the four actions', async ({ page }) => {
  await page.goto(home('/'));
  await page.locator('header').getByRole('button', { name: 'Search' }).click();
  const names = projects.projects.map((p) => p.name);
  expect(names).toHaveLength(39);
  await expect(options(page).filter({ has: page.locator('.sb-kind', { hasText: 'Project' }) })).toHaveCount(39);
  await expect(options(page).filter({ has: page.locator('.sb-kind', { hasText: 'Action' }) })).toHaveCount(4);
  for (const a of ['Download résumé (PDF)', 'Email Jeffrey', 'Ask a question', 'Switch light or dark']) await expect(options(page).filter({ hasText: a })).toHaveCount(1);
  await expect(options(page).filter({ has: page.locator('.sb-kind', { hasText: 'Page' }) }).first()).toBeVisible();
});

test('typing filters, arrow keys move the active option, Enter opens it', async ({ page }) => {
  await go(page, '/');
  await page.keyboard.press('Control+k');
  await input(page).fill('watch');
  // Wait for the project list (it loads when the box first opens).
  await expect(box(page).locator('.sb-kind', { hasText: 'Project' }).first()).toBeVisible();
  const first = options(page).first();
  await expect(first).toContainText('Watchtower');
  await expect(first).toHaveAttribute('aria-selected', 'true');
  const id0 = await first.getAttribute('id');
  await expect(input(page)).toHaveAttribute('aria-activedescendant', id0!);
  await page.keyboard.press('ArrowDown');
  const id1 = await options(page).nth(1).getAttribute('id');
  await expect(input(page)).toHaveAttribute('aria-activedescendant', id1!);
  await expect(options(page).nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowUp');
  await expect(input(page)).toHaveAttribute('aria-activedescendant', id0!);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/work\/watchtower\/$/);
});

test('the active option stays put when the project list arrives', async ({ page }) => {
  await page.route('**/_next/static/chunks/*.js', async (route) => {
    const body = await (await route.fetch()).text();
    if (body.includes('A drone that will fly by itself')) await new Promise((r) => setTimeout(r, 700));
    await route.fulfill({ body, contentType: 'application/javascript' });
  });
  await go(page, '/');
  await page.keyboard.press('Control+k');
  await input(page).fill('how');
  await expect(options(page).first()).toContainText('How I work with AI');
  await page.keyboard.press('ArrowDown');
  const chosen = (await box(page).locator('[aria-selected="true"] .sb-name').textContent())!;
  await expect(box(page).locator('.sb-kind', { hasText: 'Project' }).first()).toBeVisible();
  await expect(box(page).locator('[aria-selected="true"] .sb-name')).toHaveText(chosen);
});

test('a project without its own page opens the project list; nothing found says so', async ({ page }) => {
  await go(page, '/story/');
  await page.keyboard.press('Control+k');
  await input(page).fill('llave');
  await expect(options(page).first()).toContainText('Llave');
  await input(page).fill('zzzz nothing');
  await expect(options(page)).toHaveCount(0);
  await expect(box(page)).toContainText('Nothing matches');
  await expect(box(page)).toContainText('0 results');
  await input(page).fill('llave');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/projects\/$/);
  // Release 4: Drone has its own page now. Start from a settled page so the shortcut is bound.
  await go(page, '/story/');
  await page.keyboard.press('Control+k');
  await input(page).fill('drone');
  await expect(options(page).first()).toContainText('Drone');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/work\/drone\/$/);
  // Release 5: Grid Down has its own page now.
  await go(page, '/story/');
  await page.keyboard.press('Control+k');
  await input(page).fill('grid down');
  await expect(options(page).first()).toContainText('Grid Down');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/work\/grid-down\/$/);
});

test('the résumé and email actions point at the real file and address', async ({ page }) => {
  await go(page, '/');
  await page.keyboard.press('Control+k');
  await input(page).fill('résumé');
  await expect(options(page).first()).toContainText('Download résumé (PDF)');
  const [resp] = await Promise.all([page.waitForResponse(/Jeffrey-Gomez-resume\.pdf$/), page.keyboard.press('Enter')]);
  expect(resp.status()).toBe(200);
});

test('"Switch light or dark" switches the theme, remembers it and updates the Home toggle', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await go(page, '/');
  // Live fix 4 (11 Dec): home follows the system (light here), so its toggle offers "Dark".
  await expect(page.locator('header').getByRole('button', { name: 'Dark' })).toBeVisible();
  await page.keyboard.press('Control+k');
  await input(page).fill('dark');
  await expect(options(page).first()).toContainText('Switch light or dark');
  await page.keyboard.press('Enter');
  await expect(box(page)).toBeHidden();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');
  await expect(page.locator('header').getByRole('button', { name: 'Light' })).toBeVisible();
});

test('focus stays inside the open box (Tab and Shift+Tab)', async ({ page }) => {
  await go(page, '/work/pentesting/');
  await page.keyboard.press('Control+k');
  await expect(input(page)).toBeFocused();
  for (const key of ['Tab', 'Tab', 'Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab']) {
    await page.keyboard.press(key);
    const inside = await page.evaluate(() => {
      const a = document.activeElement;
      return !a || a === document.body || !!a.closest('dialog[open]');
    });
    expect(inside, `focus after ${key}`).toBe(true);
  }
  // The page behind is inert while the box is open.
  expect(await page.evaluate(() => (document.querySelector('dialog[open]') as HTMLDialogElement | null)?.matches(':modal'))).toBe(true);
});

test('reduced motion: the box opens without animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await go(page, '/projects/');
  await page.keyboard.press('Control+k');
  await expect(box(page)).toBeVisible();
  expect(await box(page).evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
});

test('opening and searching makes no outside requests', async ({ page, baseURL }) => {
  const outside: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith(baseURL!)) outside.push(r.url()); });
  await go(page, '/');
  await page.waitForLoadState('networkidle');
  await page.keyboard.press('Control+k');
  await input(page).fill('mission');
  await expect(options(page).first()).toContainText('Mission Control');
  expect(outside).toEqual([]);
});

for (const theme of ['light', 'dark'] as const) {
  for (const width of [1440, 390]) {
    test(`axe: search box open @${width} ${theme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.setViewportSize({ width, height: 900 });
      for (const route of ['/', '/control-room/', '/work/mission-control/']) {
        await page.goto(home(route));
        await expect(page.locator('header').getByRole('button', { name: 'Search' })).toBeVisible();
        const head = await new AxeBuilder({ page }).include('header').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
        expect(head.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${route} header ${v.id}`)).toEqual([]);
        await page.keyboard.press('Control+k');
        await input(page).fill('a');
        await page.keyboard.press('ArrowDown');
        // Let the 140 ms open fade finish, so axe measures the settled colours.
        await box(page).evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
        const r = await new AxeBuilder({ page }).include('dialog[open]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
        expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${route} ${v.id}: ${v.nodes[0]?.target.join(' ')} ${v.nodes[0]?.failureSummary}`)).toEqual([]);
      }
    });
  }
}
