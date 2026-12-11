#!/usr/bin/env node
/**
 * Fails the build on main / production if any square-bracket placeholder
 * remains in the built pages or the source copy.
 *
 * Same counting rule as the portfolio report (44 placeholders in round 4, 0 since round 5):
 * after stripping <script> and <style>, collect text that matches
 * [A CAPITAL LETTER + the rest of the bracket]. The control-room "[ ok ]"
 * marks are lowercase, so they are not counted.
 *
 * Preview and local builds always pass; they still print the count.
 * Set VERCEL_GIT_COMMIT_REF=main (or VERCEL_ENV=production) to see a failure
 * while placeholders remain. Nothing switches this off.
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { pathToFileURL } from 'node:url';

export const PLACEHOLDER_RE = /\[[A-Z][^\]\[]{2,}\]/g;

// r2 (11 Dec 2026): the space home hero ships a dated sample whose placeholders are lowercase and bracketed
// ("[sample AI headline 1]", "[source name]"), which the capital-letter rule above never counts. On a production build
// (the same VERCEL_ENV / VERCEL_GIT_COMMIT_REF test as below) these are counted too, so a hero that still shows
// sample text blocks the build. Lowercase brackets start right after the "[" (the control-room "[ ok ]" marks start with a space).
export const LOWER_PLACEHOLDER_RE = /\[[a-z][^\]\[]{2,}\]/g;
// The hero's own markers: the server markup says "sample" until the script replaces it with live data, and
// lib/space/feeds.ts says whether live feeds are on at all.
const SAMPLE_MARK_RE = /data-feed-[pw]="sample"/;
const LIVE_FEEDS_OFF_RE = /export\s+const\s+LIVE_FEEDS\s*=\s*false\b/;

const SOURCE_ROOTS = [
  ['components', ['.tsx', '.ts', '.jsx', '.js']],
  ['data', ['.json']],
  ['public', ['.html']],
  ['app', ['.tsx', '.ts', '.jsx', '.js']],
];

function walk(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    if (name.name === 'node_modules' || name.name === '.next' || name.name === '.git') continue;
    // Addendum 13: public/classic/ is the frozen, already-built earlier site. It is checked as built pages
    // (out/classic/, same rule as every other built page), not as source copy.
    if (name.name === 'classic' && /(^|[\/])public$/.test(dir)) continue;
    const p = join(dir, name.name);
    if (name.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

// Release 4: code excerpts are shown exactly as they are in the project's own files (and checked against those
// files in tests), so square brackets in code, such as the regex class [A-Za-z0-9_], are not placeholders.
// Only <pre> blocks are skipped on built pages, and only data/snippets.json in the source copy.
const VERBATIM_CODE_DATA = new Set(['data/snippets.json']);

function visibleText(html) {
  return html
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
}

function findIn(text) {
  return text.match(PLACEHOLDER_RE) || [];
}

// Production-only extras for the space home hero. Returned as rows like the ones scan() returns.
export function heroSampleRows(root = process.cwd()) {
  const rows = [];
  const outDir = join(root, 'out');
  if (existsSync(outDir)) {
    for (const file of walk(outDir).filter((f) => extname(f).toLowerCase() === '.html')) {
      const html = readFileSync(file, 'utf8');
      for (const text of visibleText(html).match(LOWER_PLACEHOLDER_RE) || []) {
        rows.push({ where: 'out', file: relative(root, file), text });
      }
      if (SAMPLE_MARK_RE.test(html)) {
        rows.push({ where: 'out', file: relative(root, file), text: 'hero marked as showing sample data (data-feed-*="sample")' });
      }
    }
  }
  const feeds = join(root, 'lib/space/feeds.ts');
  if (existsSync(feeds) && LIVE_FEEDS_OFF_RE.test(readFileSync(feeds, 'utf8'))) {
    rows.push({ where: 'source', file: 'lib/space/feeds.ts', text: 'LIVE_FEEDS is false (the hero would show the sample)' });
  }
  return rows;
}

export function scan(root = process.cwd()) {
  const found = [];

  const outDir = join(root, 'out');
  if (existsSync(outDir)) {
    for (const file of walk(outDir).filter((f) => extname(f).toLowerCase() === '.html')) {
      for (const text of findIn(visibleText(readFileSync(file, 'utf8')))) {
        found.push({ where: 'out', file: relative(root, file), text });
      }
    }
  }

  for (const [dir, exts] of SOURCE_ROOTS) {
    for (const file of walk(join(root, dir)).filter((f) => exts.includes(extname(f).toLowerCase()))) {
      if (VERBATIM_CODE_DATA.has(relative(root, file))) continue;
      for (const text of findIn(readFileSync(file, 'utf8'))) {
        found.push({ where: 'source', file: relative(root, file), text });
      }
    }
  }

  return found;
}

function tally(rows, where) {
  const list = rows.filter((r) => r.where === where);
  const byFile = new Map();
  for (const r of list) {
    if (!byFile.has(r.file)) byFile.set(r.file, []);
    byFile.get(r.file).push(r.text);
  }
  return { count: list.length, unique: new Set(list.map((r) => r.text)).size, byFile };
}

function printTally(label, t) {
  const lines = [`${label}: ${t.count} occurrence(s), ${t.unique} distinct`];
  for (const [file, items] of [...t.byFile.entries()].sort()) {
    const counts = new Map();
    for (const i of items) counts.set(i, (counts.get(i) || 0) + 1);
    const bits = [...counts].map(([k, n]) => (n > 1 ? `${k} ×${n}` : k));
    lines.push(`  ${file}: ${bits.join('; ')}`);
  }
  return lines;
}

export function run(root = process.cwd(), env = process.env) {
  const protectedBuild =
    env.VERCEL_GIT_COMMIT_REF === 'main' || env.VERCEL_ENV === 'production';
  const found = scan(root);
  if (protectedBuild) found.push(...heroSampleRows(root));
  const built = tally(found, 'out');
  const source = tally(found, 'source');
  const lines = [
    ...printTally('Built pages (out/)', built),
    ...printTally('Source copy', source),
  ];
  const remaining = Math.max(built.count, source.count);
  if (!existsSync(join(root, 'out'))) {
    lines.push('Note: out/ is missing, so built pages were not scanned.');
  }
  if (protectedBuild && (built.count > 0 || source.count > 0)) {
    lines.push(
      `FAIL: ${built.count} placeholder(s) in built pages and ${source.count} in the source copy; the build is blocked on main/production until they are filled or removed.`,
    );
    return { ok: false, built, source, remaining, lines };
  }
  const scope = protectedBuild ? 'main/production (none found)' : 'preview/local (placeholders allowed)';
  lines.push(`OK: ${scope}.`);
  return { ok: true, built, source, remaining, lines };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = run();
  console.log(result.lines.join('\n'));
  process.exit(result.ok ? 0 : 1);
}
