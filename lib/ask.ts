// Evidence matcher for "Ask about Jeffrey". No AI model and no network: it matches the visitor's words
// against data/ask-data.json, so every line of an answer points to something on this site.
// Ported 1:1 from ask/ask-engine.js (Claude, Addendum 4).
export type Status = 'shown' | 'partial' | 'gap';
export type Row = { label: string; evidence: string; href?: string; status: Status };
export type Entry = Row & { id: string; keywords: string[] };
export type Preset = { question: string; intro: string; ids?: string[]; ids_as_rows?: Row[] };
export type AskData = { entries: Entry[]; presets: Record<string, Preset> };
export type Answer = { intro: string; rows: Row[]; sources: number };

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const has = (text: string, kw: string) =>
  new RegExp('(^|[^a-z0-9+#])' + esc(kw.toLowerCase()) + '($|[^a-z0-9+#])').test(text);

const ORDER: Record<Status, number> = { shown: 0, partial: 1, gap: 2 };
export const WORD: Record<Status, string> = { shown: 'Shown', partial: 'Partial', gap: 'Gap' };

const toRow = (e: Row): Row => ({ label: e.label, evidence: e.evidence, href: e.href, status: e.status });

export function summarise(rows: Row[]): Answer {
  const n = { shown: 0, partial: 0, gap: 0 };
  rows.forEach((r) => { n[r.status]++; });
  let intro: string;
  if (!rows.length) {
    intro = 'Nothing in that text matches something I have evidence for. I only answer from what is on this site. Try naming a skill, a tool or a kind of work.';
  } else {
    const parts: string[] = [];
    if (n.shown) parts.push(n.shown + ' shown on this site');
    if (n.partial) parts.push(n.partial + ' partial');
    if (n.gap) parts.push(n.gap + (n.gap === 1 ? ' gap' : ' gaps'));
    intro = 'I recognised ' + rows.length + (rows.length === 1 ? ' requirement: ' : ' requirements: ') + parts.join(', ') + '.';
  }
  const src = new Set<string>();
  rows.forEach((r) => { if (r.href) src.add(r.href); });
  return { intro, rows, sources: src.size };
}

export function ask(data: AskData, input: string): Answer {
  const text = ' ' + String(input || '').toLowerCase().replace(/\s+/g, ' ') + ' ';
  if (!text.trim()) return { intro: 'Type a question or paste a job description first.', rows: [], sources: 0 };
  const rows = data.entries
    .filter((e) => e.keywords.some((k) => has(text, k)))
    .map(toRow)
    .sort((a, b) => ORDER[a.status] - ORDER[b.status]);
  return summarise(rows);
}

export function preset(data: AskData, id: string): Answer {
  const p = data.presets[id];
  const rows = p.ids_as_rows
    ? p.ids_as_rows.slice()
    : (p.ids as string[]).map((i) => toRow(data.entries.find((x) => x.id === i) as Entry));
  const r = summarise(rows);
  r.intro = p.intro;
  return r;
}

export const IDLE: Answer = { intro: 'Pick a question on the left, or type your own below.', rows: [], sources: 0 };
