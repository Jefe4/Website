// Skills dashboard and Selected Work explorer (17 Dec 2026). Everything here is read from data, so a finished project or a
// new proof is a data change only: data/portfolio-data.json (projects), data/planned-projects.json (planned, not built),
// data/skills-dashboard.json (skills, proofs, labels). All label copy in that file was approved by Jeffrey on 2026-12-17.
import dash from '@/data/skills-dashboard.json';
import plannedData from '@/data/planned-projects.json';
import { PROJECTS, linkLabel, slash, type Project } from '@/lib/portfolio';

export type Evidence = { src: string; kind: 'project' | 'job'; proof: string };
export type Skill = { id: string; name: string; where: string[]; learned: string; evidence: Evidence[]; planned: string[] };
export type SkillGroup = { group: string; skills: Skill[] };
export type PlannedProject = { name: string; field: string; status: string; plain: string; skills: string[]; page: string | null; live: string | null; cover: string | null; planned: true };
export type WorkItem = {
  name: string; field: string; status: string; plain: string; skills: string[]; cover: string | null;
  links: { label: string; href: string }[]; top: boolean; planned: boolean;
};

export const DASH_COPY = dash.copy as Record<string, string>;
export const SKILL_DASH = dash.groups as SkillGroup[];
export const DASH_JOBS = dash.jobs as string[];
export const PLANNED = plannedData.projects as PlannedProject[];
const TOP = dash.selectedWork.top as string[];
const NEXT = dash.selectedWork.next as string[];

function links(p: { page: string | null; live: string | null }) {
  const out: { label: string; href: string }[] = [];
  if (p.page) out.push({ label: linkLabel(p.page, 'Case study'), href: slash(p.page) });
  if (p.live) out.push({ label: linkLabel(p.live, 'Open live'), href: p.live.startsWith('/') ? slash(p.live) : p.live });
  return out;
}

// Wording about prices stays off the home page (Perspective's card line drops that clause).
const tidy = (s: string) => s.replace(', a daily briefing and market prices, centred', ', a daily briefing and regional maps, centred');

function toItem(p: Project): WorkItem {
  return { name: p.name, field: p.field, status: p.status, plain: tidy(p.plain), skills: p.skills, cover: p.cover, links: links(p), top: TOP.includes(p.name), planned: false };
}

/** Every project for Selected Work: today's top 8 first (their home order), then the next picks, then data order, then the planned ones. */
export const WORK_ITEMS: WorkItem[] = (() => {
  const rank = (n: string) => (TOP.includes(n) ? TOP.indexOf(n) : NEXT.includes(n) ? TOP.length + NEXT.indexOf(n) : 1000);
  const real = PROJECTS.map((p, i) => [p, i] as const).sort((a, b) => rank(a[0].name) - rank(b[0].name) || a[1] - b[1]).map(([p]) => toItem(p));
  const planned = PLANNED.map((p) => ({ name: p.name, field: p.field, status: p.status, plain: p.plain, skills: p.skills, cover: null, links: [], top: false, planned: true }));
  return [...real, ...planned];
})();

export const workItem = (name: string) => WORK_ITEMS.find((w) => w.name === name);
export const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
