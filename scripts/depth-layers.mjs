// Cap raised from 40 to 65. Approved: Jeffrey 2026-12-11 11:43 ET app chat (relayed Claude brief + 'Now build and push live'); Claude-chat yes 11:41 ET.
// Addendum 12, section 6 (tier 2): ask Gemini Nano Banana 3 to split ONE real capture into registered layers.
// Not shipped: lives in scripts/, writes only to _captures/ (gitignored), never to out/ or public/.
// The key is read from .env.local inside this process only. It is never printed, logged or written anywhere;
// it goes out only in the x-goog-api-key request header (not in the URL). Built-in fetch, no packages.
// Hard cap: 40 calls in total, counted in _captures/api-calls.log. One call per run; no retries.
// Usage: node scripts/depth-layers.mjs <input.png> <outDir>
import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { basename } from 'node:path';

const MODEL = 'gemini-nano-banana-3'; // AI Studio docs, models/gemini-nano-banana-3 (Stable), checked 2026-12-09
const CAP = 65;
const LOG = '_captures/api-calls.log';
const [input, outDir] = process.argv.slice(2);
if (!input || !outDir) { console.error('usage: node scripts/depth-layers.mjs <input.png> <outDir>'); process.exit(2); }

const ignored = readFileSync('.gitignore', 'utf8').split('\n').some((l) => l.trim() === '.env*.local' || l.trim() === '.env.local');
if (!ignored) { console.error('STOP: .env.local is not in .gitignore'); process.exit(3); }
let key = '';
for (const line of readFileSync('.env.local', 'utf8').split('\n')) {
  const m = line.match(/^\s*GOOGLE_API_KEY\s*=\s*(.*)\s*$/);
  if (m) key = m[1].replace(/^['"]|['"]$/g, '').trim();
}
if (!key) { console.error('STOP: GOOGLE_API_KEY missing or empty'); process.exit(4); }

const used = existsSync(LOG) ? readFileSync(LOG, 'utf8').split('\n').filter(Boolean).length : 0;
if (used >= CAP) { console.error(`STOP: cap reached (${used}/${CAP})`); process.exit(5); }

const prompt =
  'Decompose this software screenshot into 4 separate full-canvas registered layers, keeping every element at its EXACT ' +
  'original pixel coordinates and scale (do not re-center, enlarge, crop, redraw or restyle anything, and do not change any text): ' +
  '(1) the background: the app window with the 3D objects removed, ' +
  '(2) the green ESP32 board and its jumper wires isolated at their exact original position and size on a transparent background, ' +
  '(3) the breadboard, the blue servo and the black supply box isolated at their exact original position and size on a transparent background, and ' +
  '(4) the lesson side panel on the right isolated at its exact original position and size on a transparent background.';
const body = {
  contents: [{ parts: [{ inlineData: { mimeType: 'image/png', data: readFileSync(input).toString('base64') } }, { text: prompt }] }],
  generationConfig: { responseModalities: ['TEXT', 'IMAGE'], thinkingConfig: { thinkingLevel: 'HIGH' }, imageConfig: { background: 'AUTO', aspectRatio: '3:2', imageSize: '2K' } },
};

mkdirSync(outDir, { recursive: true });
const started = new Date().toISOString();
appendFileSync(LOG, `${started}\t${MODEL}\tlayer-decomposition\t${basename(input)}\n`); // counted before sending
let status = 0, errType = '', parts = [];
try {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(600000),
  });
  status = res.status;
  const j = await res.json().catch(() => ({}));
  if (!res.ok) errType = String(j?.error?.status || 'HTTP_' + res.status);
  else parts = j?.candidates?.[0]?.content?.parts || [];
  if (res.ok) writeFileSync(`${outDir}/meta.json`, JSON.stringify({ model: MODEL, started, finishReason: j?.candidates?.[0]?.finishReason, usage: j?.usageMetadata, modelVersion: j?.modelVersion }, null, 1));
} catch (e) {
  errType = e?.name === 'TimeoutError' ? 'TIMEOUT' : 'NETWORK_' + (e?.cause?.code || e?.name || 'ERROR');
}
key = '';
let n = 0; const texts = [];
for (const p of parts) {
  if (p.thought) continue;
  if (p.inlineData) { const ext = p.inlineData.mimeType === 'image/png' ? 'png' : 'jpg'; writeFileSync(`${outDir}/layer_${n++}.${ext}`, Buffer.from(p.inlineData.data, 'base64')); }
  else if (p.text) texts.push(p.text);
}
if (texts.length) writeFileSync(`${outDir}/text.txt`, texts.join('\n'));
console.log(JSON.stringify({ http: status, error: errType || null, layers: n, calls_used: used + 1, cap: CAP }));
