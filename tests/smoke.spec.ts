import { test, expect, type Page } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { ROUTES, ALL_PAGES, TOURS, PROMPT_BUILDER, PROMPT_BUILDER_SHA256, WORKFLOW_BENCH, WORKFLOW_BENCH_SHA256 } from './routes';

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => errors.push(`request failed: ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  return errors;
}

for (const route of ALL_PAGES) {
  test(`loads ${route} with no console errors and no outside requests`, async ({ page }) => {
    const errors = watchErrors(page);
    const outside: string[] = [];
    // Globe home (15 Dec 2026): the globe reads Watchtower's three public feeds on purpose; nothing else may leave the site.
    page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1') && !/^https:\/\/watchtower-web-rust\.vercel\.app\/api\/(feed|status|breaches)\.json/.test(r.url())) outside.push(r.url()); });
    await page.goto(route);
    await expect(page.locator('h1').first()).toBeVisible(); // checked before scrolling: on home the opening recedes into the globe
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } });
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    expect(outside).toEqual([]);
    await expect(page.locator('body')).not.toContainText('{{');
  });
}

test('threat demo: Play, Next step, Reset, keyboard, stops at 5', async ({ page }) => {
  await page.clock.install();
  await page.goto('/?design=liquid'); // Standard r3: the threat demo is on Liquid's home
  const demo = page.locator('#demo');
  await expect(demo).toContainText('Concept simulation');
  const status = demo.getByText(/^Step \d of 5$/);
  await expect(status).toHaveText('Step 0 of 5');
  await demo.getByRole('button', { name: 'Next step' }).click();
  await expect(status).toHaveText('Step 1 of 5');
  await expect(demo).toContainText('Watchtower: new vulnerability published.');
  await demo.getByRole('button', { name: 'Reset' }).click();
  await expect(status).toHaveText('Step 0 of 5');
  // keyboard only: focus Play and press Enter
  const play = demo.getByRole('button', { name: 'Play' });
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(status).toHaveText('Step 1 of 5');
  await expect(demo.getByRole('button', { name: 'Pause' })).toBeVisible();
  await page.clock.runFor(2400);
  await expect(status).toHaveText('Step 2 of 5');
  await page.clock.runFor(2400 * 5);
  await expect(status).toHaveText('Step 5 of 5');
  await expect(demo.getByRole('button', { name: 'Replay' })).toBeVisible();
  await expect(demo).toContainText('Fix is waiting for your approval.');
});

test('control room: filter dims to 22% and units open one at a time', async ({ page }) => {
  await page.goto('/control-room/');
  const status = page.getByRole('status');
  await expect(status).toHaveText('showing 44 of 44 units');
  const units = page.locator('button[aria-expanded]');
  await expect(units).toHaveCount(44);
  await expect(units.first()).toHaveAttribute('aria-expanded', 'true');
  const live = page.getByRole('button', { name: /^Live/ });
  await live.click();
  await expect(live).toHaveAttribute('aria-pressed', 'true');
  await expect(status).toHaveText('showing 5 of 44 units');
  const novum = page.getByRole('button', { name: /^U03 Novum Working build/ });
  const dimmed = () => novum.evaluate((el) => {
    let n: HTMLElement | null = el as HTMLElement;
    while (n) { if (getComputedStyle(n).opacity !== '1') return getComputedStyle(n).opacity; n = n.parentElement; }
    return '1';
  });
  await expect.poll(dimmed).toBe('0.22');
  await page.getByRole('button', { name: /^All/ }).click();
  await expect(status).toHaveText('showing 44 of 44 units');
  // keyboard: open Novum, first unit closes
  await novum.focus();
  await page.keyboard.press('Enter');
  await expect(novum).toHaveAttribute('aria-expanded', 'true');
  await expect(units.first()).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Space');
  await expect(novum).toHaveAttribute('aria-expanded', 'false');
});

test('projects: plain/technical switch, default Both', async ({ page }) => {
  await page.goto('/projects/');
  await page.getByRole('button', { name: 'Details', exact: true }).click();
  const plainLine = page.getByText('A calm way to follow world news: a 3D globe', { exact: false }).first();
  const techLine = page.getByText('Electron and React desktop app with a web build on Vercel', { exact: false }).first();
  const both = page.getByRole('button', { name: 'Both' });
  await expect(both).toHaveAttribute('aria-pressed', 'true');
  await expect(plainLine).toBeVisible();
  await expect(techLine).toBeVisible();
  await page.getByRole('button', { name: 'Plain words' }).click();
  await expect(techLine).toBeHidden();
  await expect(plainLine).toBeVisible();
  const tech = page.getByRole('button', { name: 'Technical detail' });
  await tech.focus();
  await page.keyboard.press('Enter');
  await expect(plainLine).toBeHidden();
  await expect(techLine).toBeVisible();
  await expect(tech).toHaveAttribute('aria-pressed', 'true');
});

test('zoom: advances through six scenes and starts over', async ({ page }) => {
  await page.goto('/zoom/');
  const status = page.getByText(/^Project \d of 6$/);
  await expect(status).toHaveText('Project 1 of 6');
  const zoomIn = page.getByRole('button', { name: 'Zoom in →' });
  await zoomIn.click();
  await expect(status).toHaveText('Project 2 of 6', { timeout: 3000 });
  await zoomIn.focus();
  await page.keyboard.press('Enter');
  await expect(status).toHaveText('Project 3 of 6', { timeout: 3000 });
  await page.getByRole('button', { name: 'Start over' }).click();
  await expect(status).toHaveText('Project 1 of 6');
});

for (const [route, n] of Object.entries(TOURS)) {
  test(`tour on ${route}: Next and Back wrap around`, async ({ page }) => {
    await page.goto(route);
    const status = page.getByText(new RegExp(`^\\d of ${n}$`));
    await expect(status).toHaveText(`1 of ${n}`);
    const shown = () => page.locator('img').evaluateAll((imgs) => imgs.filter((i) => getComputedStyle(i).display !== 'none' && i.closest('[aria-live], section')).length);
    expect(await shown()).toBeGreaterThan(0);
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await expect(status).toHaveText(`${n} of ${n}`);
    const next = page.getByRole('button', { name: 'Next', exact: true });
    await next.focus();
    await page.keyboard.press('Enter');
    await expect(status).toHaveText(`1 of ${n}`);
    await page.keyboard.press('Enter');
    await expect(status).toHaveText(`2 of ${n}`);
  });
}

test('contact is a mailto link with the chosen address', async ({ page }) => {
  await page.goto('/');
  const send = page.locator('#contact').getByRole('link', { name: 'Send message' });
  await expect(send).toHaveAttribute('href', 'mailto:jeffgomez4010@gmail.com');
  await page.locator('#c-name').fill('Ada');
  await page.locator('#c-msg').fill('Hello');
  await send.focus();
  await expect(send).toHaveAttribute('href', /^mailto:jeffgomez4010@gmail\.com\?subject=Portfolio%20note%20from%20Ada&body=Hello/);
});

test('reduced motion turns transitions and animations off', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/zoom/');
  await page.getByRole('button', { name: 'Zoom in →' }).click();
  await expect(page.getByText(/^Project \d of 6$/)).toHaveText('Project 2 of 6', { timeout: 300 });
  const moving = await page.evaluate(() => [...document.querySelectorAll('*')].filter((e) => {
    const s = getComputedStyle(e);
    return (s.transitionDuration.split(',').some((d) => parseFloat(d) > 0) || (s.animationName !== 'none' && parseFloat(s.animationDuration) > 0));
  }).length);
  expect(moving).toBe(0);
  await page.goto('/control-room/');
  const anim = await page.evaluate(() => [...document.querySelectorAll('*')].filter((e) => getComputedStyle(e).animationName !== 'none').length);
  expect(anim).toBe(0);
  await ctx.close();
});

test('no source-code links ship; the only PDF link is the résumé', async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route);
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href') || ''));
    for (const h of hrefs) {
      expect(h, route).not.toMatch(/_blob|github\.com\/jefe4\/./i);
      if (/\.pdf/i.test(h)) expect(h, route).toBe('/Jeffrey-Gomez-resume.pdf');
    }
    await expect(page.locator('#ask'), route).toHaveCount(route === '/' ? 1 : 0);
  }
});

test('skip link is the first Tab stop and moves focus to the main content', async ({ page }) => {
  for (const route of ['/', '/control-room/', '/work/novum/', '/es/']) {
    await page.goto(route);
    await page.keyboard.press('Tab');
    // Globe home (15 Dec 2026): on / the first stop is "Skip past the globe", which lands on the home page below it.
    if (route === '/') {
      const g = page.locator('a.ge-skip');
      await expect(g).toBeFocused();
      await expect(g).toBeVisible();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/#after-globe$/);
      await expect(page.locator('#after-globe')).toHaveCount(1);
      continue;
    }
    const skip = page.locator('a.skip-link');
    await expect(skip, route).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press('Enter');
    const target = (await skip.getAttribute('href'))!.slice(1);
    await expect(page).toHaveURL(new RegExp(`#${target}$`));
    await expect(page.locator(`main#${target}`)).toHaveCount(1);
  }
});

test('pentesting safe scan: runs to its report and resets', async ({ page }) => {
  await page.clock.install();
  await page.goto('/work/pentesting/');
  const tryIt = page.locator('#try');
  await expect(tryIt).toContainText('Concept simulation · not a real scan');
  await expect(tryIt).toContainText('Ready.');
  await tryIt.getByRole('button', { name: 'Run scan' }).click();
  await expect(tryIt).toContainText('Checking door 1 of 5.');
  await page.clock.runFor(900);
  await expect(tryIt).toContainText('Checking door 2 of 5.');
  await page.clock.runFor(900 * 5);
  await expect(tryIt).toContainText('Report: 2 findings, 0 exploited.');
  await expect(tryIt).toContainText('Finding: opens without signing in');
  await expect(tryIt).toContainText('Finding: two releases behind');
  await expect(tryIt.getByText('No problem found')).toHaveCount(3);
  await expect(tryIt.getByRole('button', { name: 'Run again' })).toBeVisible();
  const reset = tryIt.getByRole('button', { name: 'Reset' });
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(tryIt).toContainText('Ready.');
  await expect(tryIt.getByText('Not checked yet')).toHaveCount(5);
});

test('quantum one qubit: Mix twice returns 0; Measure after Mix gives 0 or 1 and updates the tally', async ({ page }) => {
  await page.goto('/work/quantum-lab/');
  const tryIt = page.locator('#try');
  await expect(tryIt).toContainText('It starts as a definite 0.');
  const mix = tryIt.getByRole('button', { name: 'Mix' });
  await mix.click();
  await expect(tryIt).toContainText('0 and 1 at once');
  await mix.click();
  await expect(tryIt).toContainText('Mixing again undoes the mix and returns a definite 0.');
  await tryIt.getByRole('button', { name: 'Flip' }).click();
  await expect(tryIt).toContainText('Flip turns 0 into 1 and 1 into 0, like a light switch.');
  await mix.click();
  const before = (await tryIt.textContent())!;
  await tryIt.getByRole('button', { name: 'Measure' }).click();
  await expect(tryIt).toContainText(/You looked, so it had to choose\. It is now a definite [01]\./);
  const after = (await tryIt.textContent())!;
  expect(after).not.toEqual(before);
  await tryIt.getByRole('button', { name: 'Measure' }).click();
  await expect(tryIt).toContainText(/It was already definite, so measuring just reads it: [01]\./);
});

test('one-page prints to exactly one US Letter page', async ({ page }) => {
  await page.goto('/one-page/');
  await page.emulateMedia({ media: 'print' });
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  expect(pages).toBe(1);
  const box = pdf.toString('latin1').match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/);
  expect(box && [Math.round(+box[1]), Math.round(+box[2])]).toEqual([612, 792]);
  await expect(page.locator('header nav, .vs, footer')).toHaveCount(0);
});

test('/es is served as Spanish', async ({ page }) => {
  await page.goto('/es/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/');
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.locator('.std-bar').getByRole('button', { name: 'Menu' }).click(); // Standard r3: Español is in the Menu on Standard's home
  await expect(page.getByRole('link', { name: 'Español' })).toHaveAttribute('href', '/es/');
  await expect(page.getByRole('link', { name: 'Español' })).toHaveAttribute('lang', 'es');
});

test('dark mode: follows the system, the Home button overrides it and is remembered; screenshots are not filtered', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'dark' });
  const page = await ctx.newPage();
  const bg = () => page.locator('.theme-root').evaluate((el) => getComputedStyle(el).backgroundColor);
  await page.goto('/');
  // Home follows the theme like every other page (live fix 5, 10 Dec 2026); since the Standard engineering look (11 Dec 2026)
  // its bands have their own navy and off-white.
  expect(await bg()).toBe('rgb(16, 26, 37)');
  // Standard r3: on Standard's home the light or dark button is in the menu bar's Menu
  await page.locator('.std-bar').getByRole('button', { name: 'Menu' }).click();
  const button = page.locator('.std-bar').getByRole('button', { name: 'Light' });
  await button.click();
  expect(await bg()).toBe('rgb(241, 241, 236)');
  await expect(page.locator('.std-bar').getByRole('button', { name: 'Dark' })).toBeVisible();
  // r2 A3 (13 Dec 2026): the other Standard pages share home's off-white and navy bands.
  await page.goto('/board/');
  expect(await bg()).toBe('rgb(241, 241, 236)');
  await page.goto('/');
  // Live fix 4 (10 Dec 2026): the saved Light choice now sticks on home too.
  await page.locator('.std-bar').getByRole('button', { name: 'Menu' }).click();
  await expect(page.locator('.std-bar').getByRole('button', { name: 'Dark' })).toBeVisible();
  expect(await bg()).toBe('rgb(241, 241, 236)');
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');
  await page.goto('/work/perspective/');
  expect(await bg()).toBe('rgb(241, 241, 236)');
  const filtered = await page.locator('img, .theme-root').evaluateAll((els) => els.filter((e) => getComputedStyle(e).filter !== 'none').length);
  expect(filtered).toBe(0);
  // not applied to the control room or the print sheet
  await page.goto('/control-room/');
  expect(await page.locator('.room').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(21, 24, 22)');
  await page.goto('/one-page/');
  expect(await page.locator('.onepage-root').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(255, 255, 255)');
  await ctx.close();
});

test('home has the "What I am working on" strip with its date', async ({ page }) => {
  await page.goto('/?design=liquid'); // Standard r3: the Now strip is on Liquid's home
  const now = page.getByRole('region', { name: 'What I am working on now' });
  await expect(now).toContainText('Now · updated 10 December 2026');
  await expect(now.getByRole('link', { name: 'The bigger picture →' })).toHaveAttribute('href', '/story/');
});

// Addenda 1 and 3: Prompt Builder v0.3, hosted unchanged at /prompt-builder/.
test('prompt builder: served byte-for-byte unchanged', async ({ request }) => {
  const sha = (b: Buffer) => createHash('sha256').update(b).digest('hex');
  const res = await request.get(PROMPT_BUILDER);
  expect(res.status()).toBe(200);
  expect(sha(await res.body())).toBe(sha(readFileSync('public/prompt-builder/index.html')));
  expect(sha(readFileSync('public/prompt-builder/index.html'))).toBe(PROMPT_BUILDER_SHA256);
});

test('prompt builder: "Back to portfolio" link is present and resolves', async ({ page }) => {
  await page.goto(PROMPT_BUILDER);
  const back = page.getByRole('link', { name: '← Back to portfolio' });
  await expect(back).toHaveAttribute('href', '/');
  await back.click();
  await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/$/);
  await expect(page.locator('h1').first()).toBeVisible();
});

test('prompt builder: "Your prompt" box is keyboard reachable', async ({ page }) => {
  await page.goto(PROMPT_BUILDER);
  const box = page.getByRole('region', { name: 'Your prompt' });
  await expect(box).toHaveAttribute('tabindex', '0');
  await box.focus();
  await expect(box).toBeFocused();
});

test('prompt builder: answer the first question, switch the reader, and the prompt changes', async ({ page }) => {
  await page.goto(PROMPT_BUILDER);
  const clear = page.locator('#clear-example');
  if (await clear.isVisible()) await clear.click();
  await page.locator('#q-goal').fill('Summarise this week\'s release notes for the support team.');
  const preview = page.locator('#preview');
  await expect(preview).toContainText("Summarise this week's release notes for the support team.");
  await page.locator('#layouts').getByRole('button', { name: /Any chat assistant/ }).click();
  const asChat = await preview.innerText();
  const coder = page.locator('#layouts').getByRole('button', { name: /Coding agent/ });
  await coder.click();
  await expect(coder).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => preview.innerText()).not.toBe(asChat);
  await expect(preview).toContainText('Run the tests before you say you are done.');
  await expect(preview).toContainText("Summarise this week's release notes for the support team.");
  const saved = await page.evaluate(() => localStorage.getItem('prompt-builder.v2'));
  expect(JSON.parse(saved!).target).toBe('coder');
});

// Addendum 8: Workflow Bench v0.1, hosted unchanged at /workflow-bench/.
test('workflow bench: served byte-for-byte unchanged', async ({ request }) => {
  const sha = (b: Buffer) => createHash('sha256').update(b).digest('hex');
  const res = await request.get(WORKFLOW_BENCH);
  expect(res.status()).toBe(200);
  expect(sha(await res.body())).toBe(sha(readFileSync('public/workflow-bench/index.html')));
  expect(sha(readFileSync('public/workflow-bench/index.html'))).toBe(WORKFLOW_BENCH_SHA256);
});

test('workflow bench: "Back to portfolio" resolves, and the publish recipe fills the chain', async ({ page }) => {
  await page.goto(WORKFLOW_BENCH);
  await expect(page.locator('h1')).toHaveText('Workflow Bench');
  await page.getByRole('button', { name: 'Is this safe to publish?' }).click();
  await expect(page.locator('#chain > li').first()).toBeVisible();
  expect(await page.locator('#chain > li').count()).toBeGreaterThan(1);
  const back = page.getByRole('link', { name: '← Back to portfolio' });
  await expect(back).toHaveAttribute('href', '/');
  await back.click();
  await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/$/);
});

test('no page references Google Fonts, /prompt-builder/ included', async ({ request }) => {
  for (const route of ALL_PAGES) {
    const html = await (await request.get(route)).text();
    expect(html, route).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
  }
});

test('one-page shrinks to fit a phone: whole sheet visible, no sideways scroll in its box', async ({ page }) => {
  for (const [width, scale] of [[390, 390 / 816], [768, 768 / 816], [1440, 1]] as const) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/one-page/');
    const m = await page.evaluate(() => {
      const box = document.querySelector('.onepage-screen') as HTMLElement;
      const r = document.querySelector('.onepage-root')!.getBoundingClientRect();
      return { sw: box.scrollWidth, cw: box.clientWidth, left: r.left, right: r.right, vw: document.documentElement.clientWidth };
    });
    expect(m.sw, `@${width}`).toBeLessThanOrEqual(m.cw);
    expect(m.left, `@${width}`).toBeGreaterThanOrEqual(0);
    expect(m.right, `@${width}`).toBeLessThanOrEqual(m.vw + 0.5);
    expect(m.right - m.left, `@${width}`).toBeCloseTo(816 * Math.min(1, scale), 0);
  }
  // printing is unaffected by the screen scale, even from a phone-sized window
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/one-page/');
  await page.emulateMedia({ media: 'print' });
  expect(await page.locator('.onepage-root').evaluate((el) => el.getBoundingClientRect().width)).toBe(816);
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  expect((pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length).toBe(1);
});

test('/es skip link reads "Saltar al contenido"', async ({ page }) => {
  await page.goto('/es/');
  await page.keyboard.press('Tab');
  const skip = page.locator('a.skip-link');
  await expect(skip).toBeFocused();
  await expect(skip).toHaveText('Saltar al contenido');
  expect(await skip.getAttribute('lang')).toBeNull();
});

test('DMV Iron title is "Team Member and Systems Administrator" wherever it appears', async ({ page }) => {
  await page.goto('/board/');
  await expect(page.locator('body')).toContainText('Team Member and Systems Administrator at DMV Iron Gym.');
  for (const route of ['/', '/one-page/']) {
    await page.goto(route);
    await expect(page.locator('body'), route).toContainText('Team Member and Systems Administrator');
  }
  for (const route of ROUTES) {
    await page.goto(route);
    expect(await page.locator('body').innerText(), route).not.toMatch(/(?<!and )systems administrator at DMV/i);
  }
});

test('control room [ ok ] marks stay visible but are hidden from screen readers', async ({ page }) => {
  await page.goto('/control-room/');
  const oks = page.locator('span', { hasText: /^\[ ok \]$/ });
  await expect(oks).toHaveCount(4);
  for (const el of await oks.all()) { await expect(el).toBeVisible(); await expect(el).toHaveAttribute('aria-hidden', 'true'); }
});
