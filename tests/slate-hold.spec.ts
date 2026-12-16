import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Addendum 9 (RES-7): nothing about Slate (the hosted Gamecast, slatescores.com) or a collaboration is published yet.
// A gate-5 style scan of out/. Allowed, and nothing else:
//  - the exact line from item 4: "The hosted version is called Slate" (no link, no address);
//  - the Gamecast chat aliases ("slate", "slate score", "slatescore", "slatescores") inside the chat data bundle, which are
//    match words for the chat and never shown;
//  - the existing generic chat fact about teams ("Ask him about collaboration directly"), which is unrelated to Slate.
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? walk(f) : [f];
  });
}
const ALLOWED = [
  /The hosted version is called Slate/g,
  /\\?["']slate(scores?)?\\?["']/gi,
  /\\?["']slate score\\?["']/gi,
  /Ask him about collaboration directly/g,
  // the real résumé's own line (Akkodis), shown word for word in the globe home's résumé opening (15 Dec 2026)
  /Work collaboratively within a large, coordinated team/g,
  // the existing job-description matcher's keyword list (team skills), unrelated to Slate
  /\\?["']collaborate\\?["'],\s*\\?["']collaboration\\?["']/g,
  /\\?["']collaborat\\?["']/g,
];

test('out/ says nothing about Slate, slatescore(s) or a collaboration beyond the allowed lines', () => {
  const hits: string[] = [];
  for (const f of walk('out').filter((x) => /\.(html|js|json|txt|css|xml)$/.test(x))) {
    let t = readFileSync(f, 'utf8');
    for (const a of ALLOWED) t = t.replace(a, ' ');
    for (const m of t.matchAll(/slatescores?|\bslate\b|collaborat\w*/gi)) hits.push(`${f}: ${t.slice(Math.max(0, m.index! - 40), m.index! + 60).replace(/\s+/g, ' ')}`);
  }
  expect(hits).toEqual([]);
});

test('no outside link to a Slate address anywhere in out/', () => {
  for (const f of walk('out').filter((x) => x.endsWith('.html'))) expect(readFileSync(f, 'utf8'), f).not.toMatch(/slatescores?\.com/i);
});
