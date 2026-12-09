// Addendum 13 section 2: after the frozen site is built with basePath "/classic", move the root-relative
// paths Next does not prefix itself (plain <a href>, <img src>, strings in client chunks and RSC payloads)
// under /classic, so nothing in the Classic copy leads out to the new site except the banner link.
// Usage: node scripts/classic/rewrite-classic.mjs <classic out dir>
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = process.argv[2];
if (!root) { console.error('usage: rewrite-classic.mjs <dir>'); process.exit(2); }
const TOP = readdirSync(root).filter((n) => !n.startsWith('_next') && !n.startsWith('__next') && n !== 'index.html' && n !== 'index.txt');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PFX = new RegExp(`(["'\`(=,\\s])/(?:${TOP.map(esc).join('|')})(?=[/"'\`?#)\\s,\\\\]|$)`, 'g');
const HOME_ANCHOR = /(["'`])\/#/g; // "/#work"
const HOME = /(href\\?"?\s*[:=]\s*\\?["'])\/(\\?["'])/g; // href="/", "href":"/", href:"/"
const TEXT = new Set(['.html', '.txt', '.js', '.css', '.json', '.xml', '.webmanifest', '.svg']);
let files = 0, hits = 0, banners = 0;
const BANNER = '<div class="classic-banner" role="note" lang="en" style="margin:0;padding:9px 16px;text-align:center;font:14px/1.4 var(--font-sans,system-ui),system-ui,sans-serif;background:#efeae0;color:#1c1b19;border-bottom:1px solid #d8d2c4">You are viewing the earlier version of this site. <a href="/" style="color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:3px">Go to the new version.</a></div>';
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!TEXT.has(extname(n))) continue;
    const s = readFileSync(p, 'utf8');
    let c = 0;
    const out = s
      .replace(PFX, (m, q) => { c++; return `${q}/classic${m.slice(q.length)}`; })
      .replace(HOME_ANCHOR, (m, q) => { c++; return `${q}/classic/#`; })
      .replace(HOME, (m, a, b) => { c++; return `${a}/classic/${b}`; })
      .replaceAll('/__NEW_SITE__/', '/');
    let o2 = out;
    // Stand-alone pages (not built by Next) get the same banner and noindex as the rest. Next-built pages
    // without the banner (only the framework's default 404, which carries its own noindex) are left alone:
    // editing their body would break hydration. Vercel serves the root 404 for unknown /classic/ paths anyway.
    if (extname(n) === '.html' && !o2.includes('classic-banner') && !o2.includes('self.__next_f') && /<body[^>]*>/.test(o2)) {
      o2 = o2.replace(/<head>/, '<head><meta name="robots" content="noindex, follow">')
        .replace(/<body([^>]*)>/, `<body$1>${BANNER}`);
      banners++;
    }
    if (o2 !== s) { writeFileSync(p, o2); files++; hits += c; }
  }
};
walk(root);
console.log(JSON.stringify({ prefixes: TOP, files, rewrites: hits, bannersAdded: banners }));
