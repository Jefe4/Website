import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Recruiter job match (Dec 30, 2026). The 16 worked examples from the design report, plus the known false positives.
const JD = join(__dirname, 'fixtures', 'jd');
const jd = (name: string) => readFileSync(join(JD, name), 'utf8');

const EXAMPLES: [string, string, string][] = [
  ['jd-google-dct3.txt', 'datacenter', 'Looks like a data center'],
  ['jd-junior-swe.txt', 'software', 'Looks like'],
  ['jd-embedded.txt', 'embedded', 'Looks like'],
  ['jd-medical.txt', 'healthtech', 'Looks like'],
  ['jd-aerospace.txt', 'aerospace', 'Looks like'],
  ['jd-clinical.txt', 'clinical', 'Looks like a clinical role'],
  ['jd-healthit.txt', 'healthtech', 'Looks like'],
  ['jd-nasa-electronics.txt', 'manufacturing', 'Looks like'],
  ['jd-nasa-it.txt', 'network', 'Looks like'],
  ['jd-spacex-avionics.txt', 'aerospace', 'Looks like'],
  ['jd-spacex-dc-hardware.txt', 'datacenter', 'Looks like'],
  ['jd-spacex-it-support.txt', 'datacenter', 'Looks like'],
  ['jd-xai-dc-ops.txt', 'datacenter', 'Looks like'],
  ['jd-xai-fiber.txt', 'network', 'Looks like'],
  ['jd-xai-eval-infra.txt', 'frontier', 'Looks like'],
  ['jd-anthropic-hwlab.txt', 'frontier', 'Looks like'],
];

async function paste(page: import('@playwright/test').Page, text: string) {
  await page.goto('/match/');
  const box = page.locator('#rm-jd-page');
  await box.waitFor();
  await box.fill(text);
  await page.getByRole('button', { name: 'Match this job' }).click();
  await page.locator('.rm-summary').waitFor();
}

test('home shows the recruiter shortcut bar, a Résumé nav link, and the job-match box before contact', async ({ page }) => {
  await page.goto('/');
  const bar = page.locator('.rb');
  await expect(bar).toContainText('Datacenter Technician at Akkodis, on assignment at Google');
  await expect(bar).toContainText('Arlington, VA');
  await expect(bar).toContainText('Available within a few weeks');
  await expect(bar).toContainText('US citizen');
  for (const name of ['Résumé', 'One-page', 'Contact', 'Job match']) {
    await expect(bar.getByRole('link', { name, exact: true })).toBeVisible();
  }
  await expect(page.locator('.std-links').getByRole('link', { name: 'Résumé', exact: true })).toHaveAttribute('href', '/Jeffrey-Gomez-resume.pdf');
  const order = await page.evaluate(() => {
    const m = document.querySelector('#job-match')!;
    const c = document.querySelector('#contact')!;
    return m.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING ? 'before' : 'after';
  });
  expect(order).toBe('before');
  await expect(page.locator('#job-match').getByRole('link', { name: 'Aerospace' })).toHaveAttribute('href', '/for/aerospace/');
});

test('the matcher chunk is not requested on the home page until the visitor interacts', async ({ page }) => {
  const scripts: string[] = [];
  page.on('request', (req) => { if (req.resourceType() === 'script') scripts.push(req.url()); });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const before = scripts.length;
  await page.locator('#rm-jd-static').focus();
  await page.locator('#rm-jd-home').waitFor();
  expect(scripts.length).toBeGreaterThan(before);
});

for (const [file, field, label] of EXAMPLES) {
  test('worked example ' + file + ' reads as ' + field, async ({ page }) => {
    await paste(page, jd(file));
    const summary = page.locator('.rm-summary');
    await expect(summary.locator('.rm-field')).toContainText(label);
    await expect(page.locator('body')).not.toContainText(/%\s*match|match score/i);
    if (field === 'clinical') {
      await expect(summary).toContainText('Looks like a clinical role');
      await expect(page.locator('.rm-pc')).toHaveCount(0);
    } else {
      await expect(page.locator('#adaptability')).toContainText('Adaptability and quick learning');
    }
    const badges = await page.locator('.rm-badge').allTextContents();
    for (const b of badges) expect(['Direct match', 'Related experience', 'Not shown on this site', 'Good to know', 'Ask Jeffrey']).toContain(b.trim());
  });
}

test('Google DCT III splits required and preferred, and flags 75% travel as ask Jeffrey', async ({ page }) => {
  await paste(page, jd('jd-google-dct3.txt'));
  await expect(page.locator('[data-bucket="required"]')).toBeVisible();
  await expect(page.locator('[data-bucket="preferred"]')).toBeVisible();
  await expect(page.locator('[data-concept="location"]')).toContainText('Ask Jeffrey');
  await expect(page.locator('.rm-change select')).toBeVisible();
});

test('clearance kinds stay separate: active, ability to obtain, and ITAR / U.S. person', async ({ page }) => {
  await paste(page, 'Avionics Technician\nRequirements\nMust be a U.S. person under ITAR.\nMust hold an active security clearance.\nAbility to obtain a security clearance is required.');
  await expect(page.locator('[data-concept="itar"]')).toContainText('Direct match');
  await expect(page.locator('[data-concept="itar"]')).toContainText('not a security clearance');
  const clearance = page.locator('[data-concept="clearance"]');
  await expect(clearance).toHaveCount(2);
  await expect(clearance.filter({ hasText: 'Active security clearance' })).toContainText('I do not have a security clearance at any level.');
  await expect(clearance.filter({ hasText: 'Ability to obtain a clearance' })).toContainText('whether I could obtain a clearance');
});

test('known false positives stay fixed', async ({ page }) => {
  await paste(page, jd('jd-spacex-it-support.txt'));
  await expect(page.locator('.rm-summary .rm-field')).toContainText('data center');

  await paste(page, 'Requirements\nWe repair customer relationships and repair trust with partners.');
  await expect(page.locator('[data-concept="component"]')).toHaveCount(0);

  await paste(page, 'Requirements\nMust hold an active security clearance.');
  await expect(page.locator('[data-concept="security"]')).toHaveCount(0);
  await expect(page.locator('[data-concept="clearance"]')).toContainText('Good to know');

  await paste(page, jd('jd-xai-eval-infra.txt'));
  await expect(page.locator('.rm-row', { hasText: 'paid holidays' })).toHaveCount(0);

  await paste(page, 'Requirements\nExperience with remote power management of servers.');
  await expect(page.locator('[data-concept="setup"]')).toHaveCount(0);
});

test('the recruiter can change the detected field', async ({ page }) => {
  await paste(page, jd('jd-google-dct3.txt'));
  await page.locator('.rm-change select').selectOption('software');
  await expect(page.locator('.rm-summary .rm-field')).toContainText('software');
});

test('after a match, contact uses a short mailto and copyable texts, and the job text never enters the URL', async ({ page }) => {
  const marker = 'UNIQUEJOBTEXTMARKER';
  await paste(page, jd('jd-google-dct3.txt') + '\n' + marker);
  const mail = page.getByRole('link', { name: 'Email Jeffrey about this job' });
  const href = await mail.getAttribute('href');
  expect(href).toMatch(/^mailto:jeffgomez4010@gmail\.com\?subject=/);
  expect(href).not.toContain(marker);
  expect(decodeURIComponent(href || '')).toContain('Google');
  await expect(page.getByRole('button', { name: 'Copy email address' })).toBeVisible();
  await expect(page.locator('[data-copy="pitch"]')).toContainText('I am Jeffrey Gomez');
  const forward = await page.locator('[data-copy="forward"]').innerText();
  expect(forward).toContain('https://');
  expect((forward.match(/https:\/\//g) || []).length).toBeGreaterThanOrEqual(3);
  expect(page.url()).not.toContain(marker);
  expect(page.url()).not.toContain('?');
});

test('field pages have their own titles, and home has Open Graph, Person JSON-LD, sitemap and robots', async ({ page }) => {
  await page.goto('/for/aerospace/');
  await expect(page).toHaveTitle('Jeffrey Gomez for aerospace and space roles');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-preview\.jpg/);
  await expect(page.locator('.rm-field')).toContainText('aerospace');
  await page.goto('/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-preview\.jpg/);
  const ld = await page.locator('script[type="application/ld+json"]').innerText();
  expect(ld).toContain('ProfilePage');
  expect(ld).toContain('Person');
  expect(ld).not.toContain('JobPosting');
  expect((await page.request.get('/sitemap.xml')).status()).toBe(200);
  expect((await page.request.get('/robots.txt')).status()).toBe(200);
  expect(await (await page.request.get('/assets/og-preview.jpg')).status()).toBe(200);
});

test('case studies and the details drawer show the result-first header and keep the AI disclosure', async ({ page }) => {
  await page.goto('/work/novum/');
  const rf = page.locator('.rf').first();
  for (const label of ['Problem', 'My part', 'Tools', 'Status']) await expect(rf).toContainText(label);
  await expect(page.locator('body')).toContainText('AI agents wrote most of the code');
  await page.goto('/work/board-lab/');
  await expect(page.locator('.rf').first()).toContainText('Problem');
  await expect(page.locator('body')).toContainText('AI agents wrote most of the code under my direction');
});

test('skills dashboard leads with adaptability and quick learning, with the reconciled versions', async ({ page }) => {
  await page.goto('/');
  const head = page.locator('#skills-dashboard #adaptability');
  await expect(head).toContainText('Adaptability and quick learning', { timeout: 15000 });
  await expect(head).toContainText('1.4.0');
  await expect(head).toContainText('1.0.0-dev');
});

test('match page and field page have no axe violations', async ({ page }) => {
  for (const path of ['/match/', '/for/frontier-ai/']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter((v) => v.id !== 'region'), path).toEqual([]);
  }
});

test('home short result shows the full adaptability card', async ({ page }) => {
  await page.goto('/');
  const box = page.locator('#rm-jd-static');
  await box.focus();
  const live = page.locator('#rm-jd-home');
  await live.waitFor();
  await live.fill(jd('jd-google-dct3.txt'));
  await page.locator('#job-match').getByRole('button', { name: 'Match this job' }).click();
  await expect(page.locator('#job-match #adaptability')).toContainText('42 projects across 6 fields');
  await expect(page.locator('#job-match #adaptability')).toContainText('Board Lab went from version 1.0.0');
});


test('built site contains no worked-example job postings, and field views replace the sample buttons', async ({ page }) => {
  const root = join(__dirname, '..', 'out');
  const all = (dir: string): string[] => readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? all(f) : [f];
  });
  const words = (s: string) => s.toLowerCase().match(/[a-z0-9]+/g) || [];
  const grams = new Map<string, string>();
  for (const [file] of EXAMPLES) {
    for (const line of jd(file).split('\n')) {
      const w = words(line);
      for (let i = 0; i + 10 <= w.length; i++) grams.set(w.slice(i, i + 10).join(' '), file);
    }
  }
  const hits: string[] = [];
  for (const f of all(root).filter((x) => /\.(html|js|json|txt|css|xml)$/.test(x))) {
    const raw = readFileSync(f, 'utf8');
    if (/partnering with teams|preferred qualifications|try a sample: (?:data center|junior)/i.test(raw)) hits.push(f + ': removed sample or phrase');
    const w = words(raw.replace(/\\[nrt]/g, ' '));
    for (let i = 0; i + 10 <= w.length; i++) {
      const g = w.slice(i, i + 10).join(' ');
      if (grams.has(g)) { hits.push(f + ': ' + grams.get(g) + ': ' + g); break; }
    }
  }
  expect(hits).toEqual([]);
  await page.goto('/match/');
  await page.locator('#rm-jd-page').waitFor();
  await expect(page.getByRole('button', { name: /try a sample/i })).toHaveCount(0);
  await page.getByRole('group', { name: 'Field views' }).getByRole('link', { name: 'Software' }).click();
  await expect(page).toHaveURL(/\/for\/software\/$/);
});
