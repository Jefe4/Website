'use client';
import '@/app/projects-layout-a.css';
import { NotesBody, Excerpts } from '@/components/TechNotes';
import { Fragment, useEffect, useState } from 'react';
import { useVals } from '@/lib/vals/Projects';
import ResultFirst from '@/components/match/ResultFirst';
import {
  FIELDS, FIELD_NOTES, FIELD_SLUG, PROJECTS, SKILL_COUNTS, STATUSES, STATUS_MEANING,
  isFilterableSkill, linkLabel, skillHref, slash, type Project,
} from '@/lib/portfolio';

const COVER_ALT: Record<string, string> = {
  "decompiler-desk": "Decompiler Desk compare view: a section-by-section comparison of two sample builds, with sizes, offsets and which sections changed",
  "drone-viewer": "Simulation: the drone replay viewer comparing a failed hover policy with a trained one, with a 3D flight view and the neural network's activity for each",
  "board-lab": "Board Lab interactive electronics workbench showing a 3D ESP32 DevKitC board, clickable board selector strip, and pin inspector",
  "cell-explorer": "Cell Explorer: a see-through 3D animal cell with a quarter cut away, showing the nucleus, folded endoplasmic reticulum, a Golgi stack, mitochondria and lysosomes, beside a list of its parts and six cell-type buttons",
  "workflow-bench": "Workflow Bench with the \"Is this safe to publish?\" recipe loaded and run to step 4, each step explained in plain words and technically",
  "6starswanted": "6StarsWanted home page: a Grand Theft Auto VI fan site with a live headline strip, a search box and a phone mock-up of the news feed",
  "radar-delta": "Terminal output of Radar in delta mode, comparing now with a saved snapshot from 24 October and listing only the changed versions, Electron's bundled Node first",
  "health-home": "Health Bot home screen on its dark theme: a male body map beside an inbox of published studies, with a banner reading research and education only, not medical advice",
  "gamecast-3d": "Gamecast 3D field view of an American football field from a broadcast camera, with the line of scrimmage, arcs for the ball's path and camera buttons",
  "local-ops-router": "Terminal output of the Local Ops Router test run: 49 tests, all passed",
  "bitacora": "Terminal output of the Bitácora test run: 82 tests passed, one Linux-only test left out",
  "publish-kit": "Terminal output of Publish Kit scanning a sample folder and reporting two findings in one file, without printing the secret",
  "swarm": "Sample scan: the Swarm Defense Mac health tab, listing firewall, update and signature checks from a test scan, with a note that nothing leaves the computer",
  "perspective": "Perspective web preview showing the Daily Pass brief, news clusters, and reading columns on its dark interface",
  "wt-status": "Watchtower live status monitor highlighting a degraded service banner above the watched infrastructure grid",
  "novum": "Novum desktop workspace showing the editor pane alongside the project notes and task sidebar",
  "mc-office": "Mission Control isometric office workspace with live agent rooms beside the activity log panel",
  "surveyor-cover": "Surveyor overview for a local copy of my Perspective desktop app: a green A grade, 93 out of 100, with severity cards showing 0 critical, 0 high and 0 medium",
  "pt-terminal-poster": "Recorded Surveyor run on a practice server",
  "quantum-lab-circuit": "Quantum lab interactive circuit workspace on lab Superposition with H, showing the lesson list, quantum gate controls, and state readout",
  "prompt-builder": "Prompt Builder screen with structured prompt blocks and output preview",
  "commute-compare": "Commute DMV dark route comparison map showing highway paths, drive times, and route metrics across Northern Virginia and DC",
  "anchor": "Anchor Today check-in screen with illustrated emotional prompt cards and crisis support links at the top",
  "human-os": "Human OS home screen asking where your mind is today, with topic cards beside an interactive outline diagram",
  "resonance-quotes": "Resonance web preview of the Quotes app displaying a vertical quote card in the swipe feed with category pills",
  "podcasts": "Podcasts web preview showing curated self-improvement and tech podcast episode cards with section filters",
};

const PLATE_SUBTITLE: Record<string, string> = {
  "Grid Down": "Offline · no internet",
  "Dog Watchdog": "Camera + ESP32 dispenser",
  "Roku cleanup kit": "Local device control",
  "Automation": "Scheduled pipelines",
  "Datasets and Models Watch": "Model release tracker",
  "Teaching Factory": "Structured study builder",
  "Swarm Scan": "Local host checks",
  "Hype Check": "Claim verification",
  "Iron Brief": "Daily training brief",
  "Supply": "Inventory tracking",
  "ashline": "Terminal utility",
  "Llave": "Key management",
  "Puerta": "Access layer",
  "Coursework": "CS fundamentals",
  "iOS Health app": "On-device iOS companion",
  "System Check": "Machine health checks",
};

const PILL: Record<string, string> = {
  Live: 'd96e6692', 'Working build': 'd1bc1787', 'In progress': 'd9b3f61d', Prototype: 'd9b3f61d',
  'Early stage': 'da42bad8', Paused: 'd0cf506b',
};
const STATE_TEXT = { done: 'done', progress: 'in progress', planned: 'planned' } as const;
const TOP_SKILLS = 10;
const COVER_CAPTION: Record<string, string> = { swarm: 'Sample scan' };

function slugId(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function initials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function Cover({ file }: { file: string }) {
  return (
    <div className="sc-thumb-box">
      <img
        className="sc-thumb"
        src={'/assets/' + file + '-640.webp'}
        srcSet={'/assets/' + file + '-640.webp 640w, /assets/' + file + '-1024.webp 1024w, /assets/' + file + '-1440.webp 1440w'}
        sizes="(max-width: 719px) calc(100vw - 48px), (max-width: 1059px) calc((100vw - 96px) / 2), 368px"
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
        alt={COVER_ALT[file] ?? ''}
      />
      {COVER_CAPTION[file] ? <span className="sc-thumb-cap">{COVER_CAPTION[file]}</span> : null}
    </div>
  );
}

function Nameplate({ p }: { p: Project }) {
  return (
    <div className="la-plate" aria-hidden="true" data-mono={initials(p.name)}>
      <span className="la-plate-k">{p.field}</span>
      <span className="la-plate-n">{p.name}</span>
      <span className="la-plate-s">{PLATE_SUBTITLE[p.name] ?? p.status}</span>
    </div>
  );
}

type Filters = { field: string | null; skill: string | null; status: string | null; q: string };

function fromAddress(): Filters {
  const q = new URLSearchParams(window.location.search);
  const f = (q.get('field') ?? '').toLowerCase();
  const field = FIELDS.find((n) => FIELD_SLUG[n] === f || n.toLowerCase() === f) ?? null;
  const sk = q.get('skill');
  const skill = sk && isFilterableSkill(sk) ? sk : null;
  const st = q.get('status');
  const status = STATUSES.find((s) => s.toLowerCase() === (st ?? '').toLowerCase()) ?? null;
  return { field, skill, status, q: q.get('q') ?? '' };
}

function toAddress(f: Filters) {
  const q = new URLSearchParams();
  if (f.field) q.set('field', FIELD_SLUG[f.field]);
  if (f.skill) q.set('skill', f.skill);
  if (f.status) q.set('status', f.status);
  if (f.q.trim()) q.set('q', f.q.trim());
  const s = q.toString();
  window.history.replaceState(null, '', window.location.pathname + (s ? '?' + s : ''));
}

function Drawer({
  p, drawerId, dPlain, dTech, onSkill, onClose,
}: {
  p: Project; drawerId: string; dPlain: string; dTech: string; onSkill: (s: string) => void; onClose: () => void;
}) {
  return (
    <div className="la-drawer" id={drawerId} role="region" aria-label={p.name + " details"} data-drawer-for={p.name}>
      <div className="la-drawer-head">
        <div className="la-drawer-title">
          <h4>{p.name}</h4>
          <span className={PILL[p.status] ?? "da42bad8"}>{p.status}</span>
        </div>
        <button type="button" className="la-close" onClick={onClose} aria-label={"Close details for " + p.name}>
          Close ✕
        </button>
      </div>
      <p className="la-drawer-plain" style={{ display: dPlain }}>{p.plain}</p>
      <ResultFirst name={p.name} drawer dPlain={dPlain} dTech={dTech} />
      <div className="la-drawer-cols">
        <div className="la-drawer-block">
          <p className="la-drawer-label">Features</p>
          <ul className="pf-features" aria-label={p.name + ": what works"}>
            {p.features.map((feat) => (
              <li key={feat.text} className="pf-feature">
                <span className={"pf-dot pf-dot-" + feat.state} aria-hidden="true" />
                <span>
                  {feat.text}
                  <span className="pf-sr">{" (" + STATE_TEXT[feat.state] + ")"}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="la-drawer-block">
          {p.tech ? (
            <p className="dd5526a4" style={{ display: dTech }}>
              <span className="d49274d6">Under the hood: </span>
              {p.tech}
            </p>
          ) : null}
          {p.stage ? (
            <dl className="pf-stage" aria-label={p.name + ": by layer"}>
              {Object.entries(p.stage).map(([k, val]) => (
                <div key={k} className="pf-stage-row">
                  <dt>{k}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <p className="la-drawer-label">Skills</p>
          <div className="pf-chips" aria-label={p.name + ": skills"} role="group">
            {p.skills.slice(0, 5).map((s) => (
              <a
                key={s}
                className="pf-skill"
                href={skillHref(s)}
                onClick={(e) => { e.preventDefault(); onSkill(s); }}
              >
                {s}
                <span className="pf-sr"> projects</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      {!p.page && p.notes ? (
        <details className="pf-notes">
          <summary>Technical notes<span className="pf-sr">{" for " + p.name}</span></summary>
          <NotesBody name={p.name} />
          <Excerpts name={p.name} />
        </details>
      ) : null}
    </div>
  );
}

function Card({
  p, isOpen, drawerId, dPlain, onToggle,
}: {
  p: Project; isOpen: boolean; drawerId: string; dPlain: string; onToggle: () => void;
}) {
  return (
    <article className={"d1c14708 pf-card la-card" + (isOpen ? " la-card-open" : "")} data-project={p.name}>
      <div className="la-frame">
        {p.cover && COVER_ALT[p.cover] ? <Cover file={p.cover} /> : <Nameplate p={p} />}
      </div>
      <div className="la-body">
        <div className="la-top">
          <h3 className="d8ff625c">{p.name}</h3>
          <span className={PILL[p.status] ?? "da42bad8"}>{p.status}</span>
        </div>
        <p className="la-sum" style={{ display: dPlain }}>{p.plain}</p>
        <div className="la-foot">
          <div className="la-links">
            {p.page ? <a className="db6c5ccd" href={slash(p.page)}>{linkLabel(p.page, 'Case study') + ' →'}</a> : null}
            {p.live ? <a className="db6c5ccd" href={slash(p.live)}>{linkLabel(p.live, 'Open live') + ' ↗'}</a> : null}
          </div>
          <button
            type="button"
            className="la-det-btn"
            aria-expanded={isOpen}
            aria-controls={drawerId}
            data-det-for={p.name}
            onClick={onToggle}
          >
            {isOpen ? 'Details ▴' : 'Details ▾'}
          </button>
        </div>
      </div>
    </article>
  );
}

const Chip = ({ label, count, on, onClick }: { label: string; count?: number; on: boolean; onClick: () => void }) => (
  <button type="button" className="pf-chip" aria-pressed={on} onClick={onClick}>
    {label}
    {count !== undefined ? <span className="pf-chip-n">{count}</span> : null}
  </button>
);

export default function ProjectsPageInteractive() {
  const v = useVals();
  const [f, setF] = useState<Filters>({ field: null, skill: null, status: null, q: '' });
  const [more, setMore] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [allDetails, setAllDetails] = useState(false);
  const [cols, setCols] = useState(3);

  useEffect(() => {
    const next = fromAddress();
    setF(next);
    if (next.skill && SKILL_COUNTS.findIndex(([s]) => s === next.skill) >= TOP_SKILLS) setMore(true);
    const syncCols = () => {
      const w = window.innerWidth;
      setCols(w < 720 ? 1 : w < 1060 ? 2 : 3);
    };
    syncCols();
    window.addEventListener('resize', syncCols);
    return () => window.removeEventListener('resize', syncCols);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const prev = expanded;
        setExpanded(null);
        const btn = document.querySelector<HTMLButtonElement>('button[data-det-for="' + CSS.escape(prev) + '"]');
        btn?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const set = (patch: Partial<Filters>) => {
    const next = { ...f, ...patch };
    setF(next);
    toAddress(next);
  };
  const pickSkill = (s: string) => {
    set({ skill: s });
    if (SKILL_COUNTS.findIndex(([n]) => n === s) >= TOP_SKILLS) setMore(true);
    document.getElementById('project-filters')?.scrollIntoView({ block: 'start' });
  };

  const qNorm = f.q.trim().toLowerCase();
  const match = (p: Project) =>
    (!f.field || p.field === f.field) &&
    (!f.skill || p.skills.includes(f.skill)) &&
    (!f.status || p.status === f.status) &&
    (!qNorm || (p.name + ' ' + p.plain + ' ' + p.tech + ' ' + p.skills.join(' ')).toLowerCase().includes(qNorm));
  const shown = PROJECTS.filter(match);
  const fieldCount = (n: string) => PROJECTS.filter((p) => p.field === n).length;
  const statusCount = (n: string) => PROJECTS.filter((p) => p.status === n).length;
  const topSkills = SKILL_COUNTS.slice(0, TOP_SKILLS);
  const restSkills = SKILL_COUNTS.slice(TOP_SKILLS).sort((a, b) => a[0].localeCompare(b[0]));
  const visibleSkills = more ? [...topSkills, ...restSkills] : topSkills;
  const usedStatuses = STATUSES.filter((s) => statusCount(s) > 0);
  const hasAnyFilter = Boolean(f.field || f.skill || f.status || f.q.trim());

  return (
    <main className="d4fa4e2c" id="main-content">
      <div className="de911df3">
        <div className="la-head">
          <h1 className="d4583b45">
            Everything I have built, <em className="d7adc4f6">finished or not.</em>
          </h1>
          <p className="la-head-sub">
            {PROJECTS.length + ' projects, each with an honest label for how far along it is. Grouped by field, one frame size, details on demand.'}
          </p>
        </div>
        <div className="daa7e40d">
          <span className="d5b5dd0f">Show me</span>
          {[v.b0, v.b1, v.b2].map((b, i) => (
            <button key={i} className="dea7eda2" type="button" onClick={b.go} aria-pressed={b.on} style={{ color: b.fg, background: b.bg }}>
              {['Plain words', 'Technical detail', 'Both'][i]}
            </button>
          ))}
        </div>
      </div>

      <section className="la-bar" id="project-filters" aria-label="Filter projects">
        <div className="la-bar-top">
          <div className="la-bar-pills la-bar-pills-field" role="group" aria-label="Field">
            <span className="la-bar-label">Field</span>
            <Chip label="All" count={PROJECTS.length} on={!f.field} onClick={() => set({ field: null })} />
            {FIELDS.map((name) => (
              <Chip key={name} label={name} count={fieldCount(name)} on={f.field === name} onClick={() => set({ field: name })} />
            ))}
          </div>
          <div className="la-mobile-selects">
            <select
              className="la-select"
              aria-label="Filter by field"
              value={f.field ?? ''}
              onChange={(e) => set({ field: e.target.value || null })}
            >
              <option value="">{"Field: All (" + PROJECTS.length + ")"}</option>
              {FIELDS.map((name) => (
                <option key={name} value={name}>{name + " (" + fieldCount(name) + ")"}</option>
              ))}
            </select>
            <select
              className="la-select"
              aria-label="Filter by status"
              value={f.status ?? ''}
              onChange={(e) => set({ status: e.target.value || null })}
            >
              <option value="">Status: All</option>
              {usedStatuses.map((name) => (
                <option key={name} value={name}>{name + " (" + statusCount(name) + ")"}</option>
              ))}
            </select>
          </div>
          <div className="la-bar-controls">
            <input
              type="search"
              className="la-search"
              placeholder="Search projects"
              aria-label="Search projects"
              value={f.q}
              onChange={(e) => set({ q: e.target.value })}
            />
            <button
              type="button"
              className="la-toggle"
              aria-pressed={allDetails}
              onClick={() => { setAllDetails((x) => !x); setExpanded(null); }}
            >
              {allDetails ? 'Details: On' : 'Details'}
            </button>
          </div>
        </div>

      </section>

      <section className="la-subbar" aria-label="Status and skill filters">
        <div className="la-bar-secondary">
          <div className="la-filter-row" role="group" aria-label="Status">
            <span className="la-bar-label">Status</span>
            <Chip label="All" on={!f.status} onClick={() => set({ status: null })} />
            {usedStatuses.map((name) => (
              <Chip key={name} label={name} count={statusCount(name)} on={f.status === name} onClick={() => set({ status: name })} />
            ))}
          </div>
          <div className="la-filter-row" role="group" aria-label="Skill">
            <span className="la-bar-label">Skill</span>
            <Chip label="All" on={!f.skill} onClick={() => set({ skill: null })} />
            {visibleSkills.map(([name, count]) => (
              <Chip key={name} label={name} count={count} on={f.skill === name} onClick={() => set({ skill: name })} />
            ))}
            {restSkills.length ? (
              <button
                type="button"
                className="pf-chip pf-more"
                aria-expanded={more}
                onClick={() => setMore((m) => !m)}
              >
                {more ? 'Less' : 'More'}
              </button>
            ) : null}
          </div>
          <div className="la-bar-meta">
            <span aria-live="polite">{"Showing " + shown.length + " of " + PROJECTS.length}</span>
            {hasAnyFilter ? (
              <button type="button" className="la-clear" onClick={() => set({ field: null, skill: null, status: null, q: "" })}>
                Clear filters
              </button>
            ) : null}
            <p className="pf-legend" style={{ margin: 0 }} aria-label="What the dots on a card mean">
              <span><span className="pf-dot pf-dot-done" aria-hidden="true" /> done</span>
              <span><span className="pf-dot pf-dot-progress" aria-hidden="true" /> in progress</span>
              <span><span className="pf-dot pf-dot-planned" aria-hidden="true" /> planned</span>
            </p>
          </div>
        </div>
      </section>

      {shown.length === 0 ? (
        <p className="pf-empty">No projects match those filters.</p>
      ) : (
        FIELDS.map((field) => {
          const items = shown.filter((p) => p.field === field);
          if (!items.length) return null;
          const rows: Project[][] = [];
          for (let i = 0; i < items.length; i += cols) rows.push(items.slice(i, i + cols));
          return (
            <section key={field} className="la-group" id={FIELD_SLUG[field]}>
              <div className="la-ghead">
                <h2>
                  {field}
                  <span className="la-gcount">{items.length}</span>
                </h2>
              </div>
              {FIELD_NOTES[field] ? <p className="pf-fieldnote">{FIELD_NOTES[field]}</p> : null}
              <div className="la-grid">
                {rows.map((row, rIdx) => {
                  const rowDrawers = allDetails ? row : row.filter((p) => p.name === expanded);
                  return (
                    <Fragment key={field + '-' + rIdx}>
                      {row.map((p) => {
                        const dId = 'drawer-' + slugId(p.name);
                        const isOpen = allDetails || expanded === p.name;
                        return (
                          <Card
                            key={p.name}
                            p={p}
                            isOpen={isOpen}
                            drawerId={dId}
                            dPlain={v.dPlain}
                            onToggle={() => {
                              if (allDetails) {
                                setAllDetails(false);
                                setExpanded(null);
                              } else {
                                setExpanded((cur) => (cur === p.name ? null : p.name));
                              }
                            }}
                          />
                        );
                      })}
                      {rowDrawers.map((p) => (
                        <Drawer
                          key={'d-' + p.name}
                          p={p}
                          drawerId={'drawer-' + slugId(p.name)}
                          dPlain={v.dPlain}
                          dTech={v.dTech}
                          onSkill={pickSkill}
                          onClose={() => {
                            if (allDetails) setAllDetails(false);
                            else {
                              const prev = p.name;
                              setExpanded(null);
                              const btn = document.querySelector<HTMLButtonElement>('button[data-det-for="' + CSS.escape(prev) + '"]');
                              btn?.focus();
                            }
                          }}
                        />
                      ))}
                    </Fragment>
                  );
                })}
              </div>
            </section>
          );
        })
      )}

      <section className="pf-status-key" aria-label="What the status labels mean">
        <h2>What the labels mean</h2>
        <dl>
          {Object.entries(STATUS_MEANING).map(([k, val]) => (
            <div key={k} className="pf-status-row">
              <dt>{k}</dt>
              <dd>{val}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}