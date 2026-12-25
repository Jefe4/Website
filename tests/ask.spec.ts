import { test, expect, type Page } from '@playwright/test';
import { ask, preset, type AskData } from '../lib/ask';
import askData from '../data/ask-data.json';

const DATA = askData as unknown as AskData;
const JD_AI =
  "We are hiring an AI Engineer to build agentic systems with LLMs. You will write Python and TypeScript, deploy to AWS with Kubernetes, and own production ML pipelines. 5+ years of experience and a bachelor's degree required.";
const JD_DC =
  'Data Center Technician: rack and stack equipment, fiber cabling, troubleshooting hardware. Python scripting a plus. Bilingual Spanish preferred.';
const NO_MATCH =
  'Nothing in that text matches something I have evidence for. I only answer from what is on this site. Try naming a skill, a tool or a kind of work.';
const EMPTY = 'Type a question or paste a job description first.';

// Standard r3 (13 Dec 2026): Standard's home is five bands; this section stays on Liquid's home, so it is tested there.
async function open(page: Page) {
  await page.goto('/?design=liquid');
  await page.locator('#ask').scrollIntoViewIfNeeded();
  // Release 3: the job-description matcher is the second tab of the Ask section
  await page.getByRole('tab', { name: 'Match a job description' }).click();
  return page.locator('#ask');
}
const rows = (ask$: ReturnType<Page['locator']>) => ask$.locator('tbody tr');
const status = (ask$: ReturnType<Page['locator']>) => ask$.getByRole('status');
async function table(ask$: ReturnType<Page['locator']>) {
  return ask$.locator('tbody tr').evaluateAll((trs) =>
    trs.map((tr) => {
      const tds = [...tr.querySelectorAll('td')].map((td) => (td as HTMLElement).innerText.trim());
      return { label: tds[0], evidence: tds[1], status: tds[2] };
    }),
  );
}

test.describe('Ask about Jeffrey: the evidence matcher (lib/ask.ts)', () => {
  test('1. the AI-engineer sample gives 10 rows: 5 shown, 2 partial, 3 gaps', () => {
    const r = ask(DATA, JD_AI);
    expect(r.rows).toHaveLength(10);
    expect(r.rows.filter((x) => x.status === 'shown')).toHaveLength(5);
    expect(r.rows.filter((x) => x.status === 'partial')).toHaveLength(2);
    expect(r.rows.filter((x) => x.status === 'gap')).toHaveLength(3);
    expect(r.intro).toBe('I recognised 10 requirements: 5 shown on this site, 2 partial, 3 gaps.');
  });
  test('2. the datacenter sample gives Python, datacenter and hardware work, and Spanish, all shown', () => {
    const r = ask(DATA, JD_DC);
    expect(r.rows.map((x) => [x.label, x.status])).toEqual([
      ['Python', 'shown'], ['Datacenter and hardware work', 'shown'], ['Spanish', 'shown'],
    ]);
  });
  test('3. "interpretive dance" gives no rows and the no-match sentence; empty input has its own sentence', () => {
    const r = ask(DATA, 'interpretive dance');
    expect(r.rows).toHaveLength(0);
    expect(r.intro).toBe(NO_MATCH);
    expect(ask(DATA, '   ').intro).toBe(EMPTY);
  });
  test('4. both presets return their rows; "weakest" is 4 gaps then 4 partial', () => {
    expect(preset(DATA, 'shipped').rows.map((x) => x.label)).toEqual(['Perspective', 'Watchtower', '6StarsWanted', 'Prompt Builder', 'Mission Control']);
    const w = preset(DATA, 'weakest');
    expect(w.rows.map((x) => x.status)).toEqual(['gap', 'gap', 'gap', 'gap', 'partial', 'partial', 'partial', 'partial']);
    expect(w.intro).toBe('Four gaps and four partial areas. None of these is hidden elsewhere on the site.');
  });
  test('whole-word matching: "reactive" is not "react"; "c++" and "next.js" match as phrases', () => {
    expect(ask(DATA, 'reactive').rows).toHaveLength(0);
    expect(ask(DATA, 'We use Next.js').rows.map((r) => r.label)).toContain('Web and desktop interfaces');
  });
});

test.describe('Ask about Jeffrey: the page', () => {
  test('buttons, the question bubble, the live region, real table headers, and every matching row (no 12 cap)', async ({ page }) => {
    const a = await open(page);
    await expect(a.getByRole('heading', { name: 'Ask about Jeffrey' })).toBeVisible();
    await expect(status(a)).toContainText('Pick a question on the left, or type your own below.');
    await expect(a.locator('table')).toBeHidden();

    await a.getByRole('button', { name: 'Try a sample job: AI engineer' }).click();
    await expect(status(a)).toContainText('I recognised 10 requirements: 5 shown on this site, 2 partial, 3 gaps.');
    await expect(rows(a)).toHaveCount(10);
    await expect(a.getByRole('columnheader')).toHaveText(['Requirement', 'Evidence', 'Status']);
    await expect(a.getByText(JD_AI, { exact: true })).toBeVisible(); // the question bubble
    await expect(a.getByText('Points to 5 pages on this site')).toBeVisible();
    const t = await table(a);
    expect(t.map((r) => r.status)).toEqual(['Shown', 'Shown', 'Shown', 'Shown', 'Shown', 'Partial', 'Partial', 'Gap', 'Gap', 'Gap']);

    // every match is shown: all 23 entries appear when the text names a keyword of each
    const all = DATA.entries.map((e) => e.keywords[0]).join(' ; ');
    await a.locator('#ask-q').fill(all);
    await a.getByRole('button', { name: 'Ask', exact: true }).click();
    await expect(rows(a)).toHaveCount(23);
    await expect(a.getByText(/showing the first/)).toHaveCount(0);
  });

  test('gap rows are plain text, not links; shown and partial rows link to a page', async ({ page }) => {
    const a = await open(page);
    await a.getByRole('button', { name: 'What is he weakest at?' }).click();
    await expect(rows(a)).toHaveCount(8);
    for (let i = 0; i < 8; i++) {
      const row = rows(a).nth(i);
      const gap = (await row.locator('td').nth(2).innerText()).trim() === 'Gap';
      await expect(row.locator('a:visible'), `row ${i}`).toHaveCount(gap ? 0 : 1);
    }
    await a.getByRole('button', { name: 'What has he shipped?' }).click();
    await expect(rows(a)).toHaveCount(5);
    await expect(rows(a).locator('a:visible')).toHaveCount(5);
    await expect(rows(a).locator('a:visible').nth(2)).toHaveAttribute('href', 'https://6starswanted.com');
    await expect(rows(a).locator('a:visible').nth(3)).toHaveAttribute('href', '/prompt-builder/');
  });

  test('typing and pressing Ask: Enter in the text area adds a line and does not ask; the Ask button does; empty and no-match sentences', async ({ page }) => {
    const a = await open(page);
    const box = a.getByLabel('Your question, or a job description');
    await expect(box).toHaveJSProperty('tagName', 'TEXTAREA');
    await box.click();
    await box.pressSequentially('python');
    await page.keyboard.press('Enter');
    await box.pressSequentially('spanish');
    await expect(box).toHaveValue('python\nspanish');
    await expect(status(a)).toContainText('Pick a question on the left'); // Enter did not submit
    await a.getByRole('button', { name: 'Ask', exact: true }).click();
    await expect(rows(a)).toHaveCount(2);

    await box.fill('interpretive dance');
    await a.getByRole('button', { name: 'Ask', exact: true }).click();
    await expect(status(a)).toContainText(NO_MATCH);
    await expect(a.locator('table')).toBeHidden();

    await box.fill('');
    await a.getByRole('button', { name: 'Ask', exact: true }).click();
    await expect(status(a)).toContainText(EMPTY);
  });

  test('5. typing a question and pressing Ask (and every other control) makes zero network requests', async ({ page }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { __net: string[] };
      w.__net = [];
      const log = (k: string) => () => { w.__net.push(k); };
      const f = window.fetch.bind(window);
      // Globe home (15 Dec 2026): the globe's reads of Watchtower's public feeds are not Ask's.
      window.fetch = ((...a: Parameters<typeof fetch>) => { if (!String(a[0]).startsWith('https://watchtower-web-rust.vercel.app/api/') && !String(a[0]).startsWith('/globe/')) log('fetch')(); return f(...a); }) as typeof fetch;
      const open = XMLHttpRequest.prototype.open;
      XMLHttpRequest.prototype.open = function (...a: unknown[]) { log('xhr')(); return (open as (...x: unknown[]) => void).apply(this, a); };
      navigator.sendBeacon = () => { log('beacon')(); return true; };
      const WS = window.WebSocket;
      (window as unknown as { WebSocket: unknown }).WebSocket = function (...a: ConstructorParameters<typeof WebSocket>) { log('ws')(); return new WS(...a); };
    });
    const a = await open(page);
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-sh-root][data-ready], .ge.ge-on'); // globe home (15 Dec 2026): wait for the globe instead // r2: the globe script loads after the page does; do not count its files as Ask's
    await page.waitForLoadState('networkidle');
    const requests: string[] = [];
    page.on('request', (r) => { if (!/^https:\/\/watchtower-web-rust\.vercel\.app\/api\/(feed|status|breaches)\.json/.test(r.url())) requests.push(`${r.method()} ${r.url()}`); }); // globe home reads Watchtower's public feeds
    page.on('websocket', (w) => requests.push(`WS ${w.url()}`));

    const box = a.getByLabel('Your question, or a job description');
    await box.click();
    await box.pressSequentially('Do you know Python and React? I need an AI agent engineer.');
    await a.getByRole('button', { name: 'Ask', exact: true }).click();
    await expect(rows(a).first()).toBeVisible();
    for (const name of ['What has he shipped?', 'What is he weakest at?', 'Try a sample job: AI engineer', 'Try a sample job: datacenter technician']) {
      await a.getByRole('button', { name }).click();
      await expect(rows(a).first()).toBeVisible();
    }
    await box.fill('interpretive dance');
    await a.getByRole('button', { name: 'Ask', exact: true }).click();
    await page.waitForTimeout(600);

    expect(requests, 'network requests while using Ask').toEqual([]);
    expect(await page.evaluate(() => (window as unknown as { __net: string[] }).__net), 'fetch/XHR/beacon/WebSocket calls').toEqual([]);
  });

  test('the nav has an Ask link that lands on the section, and the Board view links to it', async ({ page }) => {
    await page.goto('/?design=liquid'); // Standard r3: Liquid's header keeps the Ask link and the section
    await page.locator('header a[href="#ask"]').first().click();
    await expect(page).toHaveURL(/#ask$/);
    await expect(page.locator('#ask')).toBeInViewport();
    await page.goto('/board/');
    await page.getByRole('link', { name: /Ask a question/ }).click();
    await expect(page).toHaveURL(/\/#ask$/);
  });
});
