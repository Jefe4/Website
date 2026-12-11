import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RESUME_PATH, RESUME_SHA256, RESUME_BYTES } from './routes';

// Addendum 6: the résumé download.
test('résumé: the three designed links (plus the two "résumé" buttons that pointed at #contact) point at the PDF, which returns 200 application/pdf and matches the pinned hash and size', async ({ page, request }) => {
  await page.goto('/');
  const home = await page.locator(`a[href="${RESUME_PATH}"]`).evaluateAll((as) => as.map((a) => (a as HTMLElement).innerText.trim()));
  expect(home).toEqual(expect.arrayContaining(['Résumé (PDF) →', 'Download résumé (PDF)']));
  await page.goto('/board/');
  await expect(page.getByRole('link', { name: 'Download résumé (PDF) →' })).toHaveAttribute('href', RESUME_PATH);

  const res = await request.get(RESUME_PATH);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toMatch(/^application\/pdf/);
  const body = await res.body();
  expect(body.length).toBe(RESUME_BYTES);
  expect(createHash('sha256').update(body).digest('hex')).toBe(RESUME_SHA256);
  expect(createHash('sha256').update(readFileSync(join(process.cwd(), 'public/Jeffrey-Gomez-resume.pdf'))).digest('hex')).toBe(RESUME_SHA256);
});

test('every link whose text mentions résumé points at the PDF', async ({ page }) => {
  for (const route of ['/', '/board/', '/one-page/', '/es/', '/story/']) {
    await page.goto(route);
    const bad = await page.locator('a', { hasText: /résumé|resume/i }).evaluateAll((as) =>
      as.map((a) => a.getAttribute('href')).filter((h) => h !== '/Jeffrey-Gomez-resume.pdf'));
    expect(bad, route).toEqual([]);
  }
});

// Addendum 5: "Why I built it", in Jeffrey's words (verbatim from the addendum).
const WHY: Record<string, string> = {
  '/work/perspective/': 'I built Perspective so that I, and anyone else, can know what is going on around the world. Everyone comes from a different background and culture, so the news a person sees should reflect that. I wanted a more refined and less biased way to follow the news and learn about events around the world.',
  '/work/watchtower/': 'I wanted one dashboard that watches the security side of the internet and shows me whether there is a vulnerability I should know about. I think of it as a more refined take on tools like McAfee, built for the world of AI.',
  '/work/novum/': 'Novum is a personal desk for working with AI models that run on my own Mac. Its centre is a coding harness: a small model plans and a larger one edits files inside one folder I choose, with a turn cap and a rewind for every step. The local 0.12 builds add a read-only Plan mode, a confined terminal and a beginner mode where I approve every change. Around it sit a task queue for helper bots that run on local models while the app is open, and screens for seeing how models work. I built it to break AI down into parts I could understand.',
  '/work/mission-control/': 'I wanted an interactive way to see my bots and what each one is working on. With so many of them running, it is easy to get lost and lose sight of the end goal, so I built a way to see the work as it happens.',
  '/work/pentesting/': 'I built it to test the applications and software I make or own. I want to check their security and find what needs fixing before something goes to production or gets an update. It looks at my software from a different angle, to catch something I missed or a weakness I did not know about.',
  '/work/quantum-lab/': 'I want to learn the ideas behind quantum computing and how computers will behave in this new era. The interactive labs help me understand quantum properties, and I hope to use that in real-world applications in the future.',
};
for (const [route, text] of Object.entries(WHY)) {
  test(`"Why I built it" on ${route} is the single paragraph Jeffrey wrote`, async ({ page }) => {
    await page.goto(route);
    const h = page.getByRole('heading', { name: 'Why I built it' });
    await expect(h).toHaveCount(1);
    const section = h.locator('xpath=ancestor::*[.//p[normalize-space()="' + text.replace(/"/g, '') + '"]][1]');
    await expect(section.getByText(text, { exact: true })).toHaveCount(1);
    expect(await page.locator('body').innerText()).not.toMatch(/\[[A-Z][^\]]{2,}\]/);
  });
}

// Addendum 4: values that replaced placeholders.
test('home and one-page carry the answered values (hybrid, reply time, LinkedIn, domain) and no empty code/demo rows', async ({ page }) => {
  await page.goto('/');
  const t = await page.locator('body').innerText();
  expect(t).toContain('Hybrid preferred · can start within a few weeks');
  expect(t).toContain('within 24 to 48 hours');
  await expect(page.getByRole('link', { name: 'LinkedIn', exact: true })).toHaveAttribute('href', 'https://www.linkedin.com/in/jeffrey-gomez-961520169/');
  // Space home (11 Dec 2026, r2): the hero's dated sample keeps lowercase bracketed placeholders for local work and tests only.
  // The hero is back in the bracket test: the only brackets allowed inside it are the sample's own, and the production
  // placeholder guard (tests/placeholders.spec.ts) fails a production build while any of them are there.
  await expect(page.locator('[data-sh-root]')).toHaveAttribute('data-feed-p', 'sample');
  const heroBrackets = await page.evaluate(() => { const h = document.querySelector('[data-sh-root]')!.cloneNode(true) as HTMLElement; h.querySelectorAll('script, style, noscript').forEach((e) => e.remove()); return Array.from(new Set((h.textContent || '').match(/\[[^\]\[]*\]/g) || [])); });
  const allowed = /^\[(sample[^\]]*|source name)\]$/;
  expect(heroBrackets.filter((b) => !allowed.test(b)), 'brackets in the hero that are not the sample').toEqual([]);
  const rest = await page.evaluate(() => { const b = document.body.cloneNode(true) as HTMLElement; b.querySelectorAll('[data-sh-root], script, style, noscript').forEach((e) => e.remove()); return b.textContent || ''; });
  expect(rest).not.toMatch(/CODE LINK|DEMO LINK|\[/);
  await page.goto('/one-page/');
  const o = await page.locator('body').innerText();
  expect(o).toContain('mynameisjeff.info');
  expect(o).toContain('linkedin.com/in/jeffrey-gomez-961520169');
});
