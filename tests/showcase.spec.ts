import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import showcase from '../data/showcase.json';

// Project showcase, slice 1 (BRIEF-project-showcase.md): clip player, numbered points, before/after,
// terminal replay, contact sheet, clickable "How it works", thumbnails, and the two link fixes.

const mediaRequests = (page: Page) => {
  const seen: string[] = [];
  page.on('request', (r) => { if (/\/media\/.+\.(webm|mp4)$/.test(r.url())) seen.push(r.url()); });
  return seen;
};
// Simulates the current chapter reaching its end (once it is really playing), without waiting 5 s.
const endCurrent = async (page: Page) => {
  const v = page.locator('#clips .sc-clip-layer:not([hidden]) video');
  await expect.poll(() => v.evaluate((el: HTMLVideoElement) => !el.paused && el.readyState >= 2)).toBe(true);
  await v.evaluate((el: HTMLVideoElement) => { el.pause(); el.dispatchEvent(new Event('ended')); });
};
const scrollAll = (page: Page) => page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
});

for (const [route, key] of [['/work/watchtower/', 'watchtower'], ['/work/mission-control/', 'missionControl']] as const) {
  const run = showcase[key].run;
  test(`clip player on ${route}: only the poster loads; Play fetches the first chapter`, async ({ page }) => {
    const seen = mediaRequests(page);
    await page.goto(route);
    await scrollAll(page);
    const player = page.locator('#clips');
    await expect(player.locator('video')).toHaveCount(0);
    await expect(player.locator('img')).toHaveCount(1);
    await expect(player.locator('img')).toHaveAttribute('src', `/media/${run.chapters[0].clip}-poster-1280.webp`);
    expect(seen).toEqual([]);
    await expect(player.getByRole('button', { name: `1 · ${run.chapters[0].chip}`, exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(player.locator('.sc-clip-cap')).toContainText(run.chapters[0].caption);
    await player.getByRole('button', { name: 'Play', exact: true }).click();
    const video = player.locator('video');
    await expect(video).toHaveCount(1);
    await expect(video).toHaveAttribute('preload', 'none');
    await expect(video.locator('source').first()).toHaveAttribute('src', `/media/${run.chapters[0].clip}.webm`);
    await expect.poll(() => seen.length).toBeGreaterThan(0);
    expect(seen.every((u) => u.includes(run.chapters[0].clip))).toBe(true);
  });

  test(`clip player on ${route}: chapters by keyboard, play in order, stop after the last`, async ({ page }) => {
    await page.goto(route);
    const player = page.locator('#clips');
    const chip2 = player.getByRole('button', { name: `2 · ${run.chapters[1].chip}`, exact: true });
    await chip2.focus();
    await page.keyboard.press('Enter');
    await expect(chip2).toHaveAttribute('aria-pressed', 'true');
    await expect(player.locator('.sc-clip-cap')).toContainText(run.chapters[1].caption);
    // the end of chapter 2 starts chapter 3; the end of chapter 3 stops with "Play again"
    await endCurrent(page);
    await expect(player.getByRole('button', { name: `3 · ${run.chapters[2].chip}`, exact: true })).toHaveAttribute('aria-pressed', 'true');
    await endCurrent(page);
    await expect(player.getByRole('button', { name: 'Play again', exact: true })).toBeVisible();
    await expect(player.locator('video')).toHaveCount(2); // chapter 1 was never played, so never fetched
  });

  test(`clip player on ${route}: reduced motion never starts a clip by itself`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const seen = mediaRequests(page);
    await page.goto(route);
    const player = page.locator('#clips');
    await player.getByRole('button', { name: `2 · ${run.chapters[1].chip}`, exact: true }).click();
    await expect(player.locator('.sc-clip-cap')).toContainText(run.chapters[1].caption);
    await expect(player.locator('video')).toHaveCount(0);
    await expect(player.locator('img')).toHaveAttribute('src', `/media/${run.chapters[1].clip}-poster-1280.webp`);
    expect(seen).toEqual([]);
    await player.getByRole('button', { name: 'Play', exact: true }).click(); // Play still works when asked
    await expect(player.locator('video')).toHaveCount(1);
    await endCurrent(page);
    await expect(player.getByRole('button', { name: `2 · ${run.chapters[1].chip}`, exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(player.locator('video')).toHaveCount(1); // chapter 3 was not started
  });

  test(`numbered points on ${route}: pins, Back/Next by keyboard, 34 px targets`, async ({ page }) => {
    const pts = showcase[key].points.points;
    await page.goto(route);
    const box = page.locator('#points');
    const pins = box.locator('.sc-pin');
    await expect(pins).toHaveCount(pts.length);
    for (const b of await pins.all()) { const r = (await b.boundingBox())!; expect(r.width).toBeGreaterThanOrEqual(34); expect(r.height).toBeGreaterThanOrEqual(34); }
    await pins.nth(2).click();
    await expect(box.getByText(`Point 3 of ${pts.length}`)).toBeVisible();
    await expect(box.locator('.sc-points-title')).toHaveText(pts[2].title);
    await expect(pins.nth(2)).toHaveAttribute('aria-pressed', 'true');
    const next = box.getByRole('button', { name: 'Next', exact: true });
    await next.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');
    await expect(box.locator('.sc-points-title')).toHaveText(pts[0].title);
    await box.getByRole('button', { name: 'Back', exact: true }).click();
    await expect(box.locator('.sc-points-title')).toHaveText(pts[pts.length - 1].title);
  });

  test(`numbered points on ${route}: under 700 px the text panel sits under the picture`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route);
    const pic = (await page.locator('#points .sc-points-pic').boundingBox())!;
    const panel = (await page.locator('#points .sc-points-panel').boundingBox())!;
    expect(panel.y).toBeGreaterThanOrEqual(pic.y + pic.height - 1);
    await expect(page.locator('#points .sc-pin')).toHaveCount(showcase[key].points.points.length);
  });
}

test('no JavaScript: points as a list, clip posters and captions, the full terminal text, sheet as links', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/work/watchtower/');
  await expect(page.locator('#points .sc-points-list li')).toHaveCount(4);
  await expect(page.locator('#clips .sc-clip-fallback li')).toHaveCount(3);
  await expect(page.locator('#clips img')).toHaveCount(1);
  await expect(page.locator('#sheet a[href$="-1440.webp"]')).toHaveCount(12);
  await page.goto('/work/pentesting/');
  const lines = showcase.pentesting.terminal.lines;
  await expect(page.locator('#replay .sc-term-screen > div')).toHaveCount(lines.length);
  await expect(page.locator('#replay details pre')).toHaveText(lines.join('\n'), { useInnerText: false });
  await ctx.close();
});

test('before and after: arrow keys move the split; both pictures are the same size', async ({ page }) => {
  await page.goto('/work/mission-control/');
  // The header Search button appears once the page has hydrated, so key presses reach React.
  await expect(page.locator('header').getByRole('button', { name: 'Search' })).toBeVisible();
  const ba = page.locator('#ba');
  await expect(ba.getByText(showcase.missionControl.beforeAfter.caption)).toBeVisible();
  const range = ba.getByRole('slider', { name: 'Slide to compare' });
  await expect(range).toHaveValue('50');
  await range.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(range).toHaveValue('52');
  await expect(ba.locator('.sc-ba-before')).toHaveAttribute('style', /inset\(0px 48% 0px 0px\)|inset\(0 48% 0 0\)/);
  await page.keyboard.press('Home');
  await expect(range).toHaveValue('0');
  // Scroll the section well into view so the browser starts both lazy pictures, then wait for both
  // (with room for a busy full run) before measuring. Both must have the same natural size.
  await ba.scrollIntoViewIfNeeded();
  await ba.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  // The slider sits at 0, so the "before" picture is fully clipped; a browser under load may defer a clipped lazy
  // picture indefinitely. Ask for both now (the page keeps loading="lazy"); this test is about their sizes.
  await ba.locator('img').evaluateAll((imgs) => (imgs as HTMLImageElement[]).forEach((i) => { i.loading = 'eager'; }));
  const sizes = () => ba.locator('img').evaluateAll((imgs) => (imgs as HTMLImageElement[]).map((i) => (i.complete && i.naturalWidth ? `${i.naturalWidth}x${i.naturalHeight}` : 'loading')));
  await expect.poll(async () => (await sizes()).includes('loading'), { timeout: 20_000, intervals: [100, 250, 500] }).toBe(false);
  expect(new Set(await sizes()).size).toBe(1);
});

test('terminal replay: full text first, Start over, Next line, Play types it out and stops', async ({ page }) => {
  await page.clock.install();
  await page.goto('/work/pentesting/');
  const t = showcase.pentesting.terminal;
  const box = page.locator('#replay');
  const count = box.locator('.sc-term-count');
  await expect(count).toHaveText(`Line ${t.lines.length} of ${t.lines.length}`);
  await expect(box.getByRole('button', { name: 'Play again', exact: true })).toBeVisible();
  await box.getByRole('button', { name: 'Start over' }).click();
  await expect(count).toHaveText(`Line 0 of ${t.lines.length}`);
  const next = box.getByRole('button', { name: 'Next line' });
  await next.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expect(count).toHaveText(`Line 2 of ${t.lines.length}`);
  await expect(box.locator('.sc-term-screen')).toContainText(t.lines[1]);
  await expect(box.locator('.sc-term-steps li.is-on')).toHaveText(t.side[0]);
  await box.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(box.getByRole('button', { name: 'Pause', exact: true })).toBeVisible();
  await page.clock.runFor(60_000);
  await expect(count).toHaveText(`Line ${t.lines.length} of ${t.lines.length}`);
  await expect(box.getByRole('button', { name: 'Play again', exact: true })).toBeVisible();
  const shown = await box.locator('.sc-term-screen > div').allTextContents();
  expect(shown).toEqual(t.lines);
});

test('terminal replay: reduced motion shows the full text at once, with no typing', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/work/pentesting/');
  const box = page.locator('#replay');
  const n = showcase.pentesting.terminal.lines.length;
  await box.getByRole('button', { name: 'Start over' }).click();
  await expect(box.locator('.sc-term-count')).toHaveText(`Line 0 of ${n}`);
  await box.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(box.locator('.sc-term-count')).toHaveText(`Line ${n} of ${n}`);
  await expect(box.locator('.sc-t-caret')).toHaveCount(0);
});

test('PenTesting: the recorded transcript is 10 to 16 lines, loopback only, no home paths', async () => {
  const lines = showcase.pentesting.terminal.lines;
  expect(lines.length).toBeGreaterThanOrEqual(10);
  expect(lines.length).toBeLessThanOrEqual(16);
  const text = lines.join('\n');
  expect(text).not.toMatch(/\/Users\/|\/home\/|\/workspace|jefe/i);
  for (const ip of text.match(/\b\d{1,3}(\.\d{1,3}){3}\b/g) ?? []) expect(ip).toBe('127.0.0.1');
  expect(showcase.pentesting.terminal.steps).toHaveLength(lines.length);
});

test('contact sheet: dialog with Back, Next, arrow keys and Escape; focus returns to the tile', async ({ page }) => {
  await page.goto('/work/watchtower/');
  const items = showcase.watchtower.sheet.items;
  const tiles = page.locator('#sheet .sc-sheet-tile');
  await expect(tiles).toHaveCount(items.length);
  await tiles.nth(2).click();
  const dlg = page.locator('#sheet dialog');
  await expect(dlg).toBeVisible();
  await expect(dlg.locator('.sc-dialog-cap')).toHaveText(`03 of ${items.length} · ${items[2].caption}`);
  await page.keyboard.press('ArrowRight');
  await expect(dlg.locator('.sc-dialog-cap')).toHaveText(`04 of ${items.length} · ${items[3].caption}`);
  await dlg.getByRole('button', { name: 'Back', exact: true }).click();
  await page.keyboard.press('ArrowLeft');
  await expect(dlg.locator('.sc-dialog-cap')).toHaveText(`02 of ${items.length} · ${items[1].caption}`);
  await page.keyboard.press('Escape');
  await expect(dlg).toBeHidden();
  await expect(tiles.nth(1)).toBeFocused();
  // keyboard open
  await tiles.nth(0).focus();
  await page.keyboard.press('Enter');
  await expect(dlg).toBeVisible();
  await dlg.getByRole('button', { name: 'Close' }).click();
  await expect(tiles.nth(0)).toBeFocused();
});

for (const [route, key] of [['/work/watchtower/', 'watchtower'], ['/work/mission-control/', 'missionControl']] as const) {
  test(`how it works on ${route}: boxes are buttons that show one extra sentence`, async ({ page }) => {
    await page.goto(route);
    const extras = showcase[key].how;
    const boxes = page.locator('.sc-how-box[aria-expanded]');
    await expect(boxes).toHaveCount(extras.length);
    await expect(page.getByText(extras[1])).toBeHidden();
    await boxes.nth(1).focus();
    await page.keyboard.press('Enter');
    await expect(boxes.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText(extras[1])).toBeVisible();
    await boxes.nth(2).click();
    await expect(page.getByText(extras[1])).toBeHidden();
    await expect(page.getByText(extras[2])).toBeVisible();
  });
}

test('PenTesting: hero is the cropped last five lines of the replay, the "Illustration" label is gone, five How it works boxes', async ({ page }) => {
  await page.goto('/work/pentesting/');
  await expect(page.locator('main img').first()).toHaveAttribute('src', '/assets/pt-terminal-hero-1440.webp');
  await expect(page.getByText('Illustration', { exact: true })).toHaveCount(0);
  await expect(page.locator('.sc-how-static')).toHaveCount(5);
  await expect(page.getByText('Try it: a safe scan')).toBeVisible();
  await expect(page.getByText('Concept simulation · not a real scan')).toBeVisible();
});

test('the old "Take the tour" sections are gone from Watchtower and Mission Control', async ({ page }) => {
  for (const r of ['/work/watchtower/', '/work/mission-control/']) {
    await page.goto(r);
    await expect(page.getByText('Take the tour')).toHaveCount(0);
    await expect(page.locator('#tour')).toHaveCount(0);
  }
});

test('evidence strips: four numbers and an "as of" line on each showcase page', async ({ page }) => {
  for (const [r, k] of [['/work/watchtower/', 'watchtower'], ['/work/mission-control/', 'missionControl'], ['/work/pentesting/', 'pentesting']] as const) {
    await page.goto(r);
    const items = page.locator('.sc-ev-item');
    await expect(items).toHaveCount(4);
    for (const [n, t] of showcase[k].evidence.items) await expect(page.locator('.sc-evidence')).toContainText(`${n}${t}`);
    await expect(page.locator('.sc-ev-asof')).toHaveText(showcase[k].evidence.asOf);
  }
});

// axe on the interactive states (dialog open, a box expanded, a clip playing, replay part-way), both themes.
for (const theme of ['light', 'dark'] as const) {
  for (const width of [1440, 390]) {
    test(`axe showcase interactive states @${width} ${theme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.setViewportSize({ width, height: 900 });
      const check = async (sel: string) => {
        const r = await new AxeBuilder({ page }).include(sel).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
        expect(r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${sel} ${v.id}: ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
      };
      await page.goto('/work/watchtower/');
      await page.locator('.sc-how-box').nth(1).click();
      await check('.sc-how');
      await page.locator('#clips').getByRole('button', { name: 'Play', exact: true }).click();
      await expect(page.locator('#clips video')).toHaveCount(1);
      await check('#clips');
      await page.locator('#sheet .sc-sheet-tile').nth(4).click();
      await check('#sheet dialog');
      await page.keyboard.press('Escape');
      await page.goto('/work/pentesting/');
      await page.locator('#replay').getByRole('button', { name: 'Start over' }).click();
      await page.locator('#replay').getByRole('button', { name: 'Next line' }).click();
      await page.locator('#replay').getByRole('button', { name: 'Next line' }).click();
      await page.locator('#replay details summary').click();
      await check('#replay');
    });
  }
}
