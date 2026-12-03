// Single source for the projects page, the home skills block and the one-page sheet:
// data/portfolio-data.json (copied from the design handoff, v2). Nothing here is typed twice.
import data from '@/data/portfolio-data.json';
import legacy from '@/data/projects.json';

export type Feature = { text: string; state: 'done' | 'progress' | 'planned' };
export type Project = {
  name: string; field: string; status: string; plain: string; tech: string; skills: string[];
  features: Feature[]; page: string | null; live: string | null; cover: string | null;
  stage: Record<string, string> | null; aliases: string[];
  notes: { limits: string; parts: string; why: string; testing: string } | null;
};
export type SkillGroup = { group: string; items: string[]; proof: string[] };

export const PROJECTS = data.projects as unknown as Project[];
export const FIELDS = data.fields as string[];
export const FIELD_NOTES = data.fieldNotes as Record<string, string>;
export const SKILL_GROUPS = data.skills as SkillGroup[];
export const STATUSES = ['Live', 'Working build', 'In progress', 'Prototype', 'Early stage', 'Paused'];

export const FIELD_SLUG: Record<string, string> = {
  'Embedded engineering': 'embedded',
  'AI and machine learning': 'ai',
  Security: 'security',
  'Apps and tools': 'apps',
  'Games, sports and media': 'games',
  Foundations: 'foundations',
};

export const STATUS_MEANING = legacy.statusMeaning as Record<string, string>;

/** Skills by project count (then A to Z). */
export const SKILL_COUNTS: [string, number][] = (() => {
  const m = new Map<string, number>();
  for (const p of PROJECTS) for (const s of p.skills) m.set(s, (m.get(s) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
})();

export const slash = (href: string) => (href.startsWith('/') && !href.endsWith('/') ? `${href}/` : href);

/** Link labels as before (Case study, Open live, Try it ...), keyed by href. */
const LABELS = new Map<string, string>();
for (const p of legacy.projects) for (const l of p.links) LABELS.set(slash(l.href), l.label);
export const linkLabel = (href: string, fallback: string) => LABELS.get(slash(href)) ?? fallback;

export const skillHref = (s: string) => `/projects/?skill=${encodeURIComponent(s)}`;
const skillSet = new Set(SKILL_COUNTS.map(([s]) => s));
export const isFilterableSkill = (s: string) => skillSet.has(s);

// Release 4: code excerpts (data/snippets.json), copied from the projects' own files and checked against them.
import snippetData from '@/data/snippets.json';
export type Snippet = { project: string; title: string; lang: string; file: string; lines: string; why: string; code: string };
export const SNIPPETS = snippetData as Snippet[];
export const snippetsFor = (name: string) => SNIPPETS.filter((s) => s.project === name);
export const projectByName = (name: string) => PROJECTS.find((p) => p.name === name)!;
