'use client';
import { NotesBody, Excerpts } from '@/components/TechNotes';

import { useEffect, useState } from 'react';
import { useVals } from '@/lib/vals/Projects';
import {
  FIELDS, FIELD_NOTES, FIELD_SLUG, PROJECTS, SKILL_COUNTS, STATUSES, STATUS_MEANING,
  isFilterableSkill, linkLabel, skillHref, slash, type Project,
} from '@/lib/portfolio';

// Generated from data/portfolio-data.json: the cards, counts, chips and notes below are all read from it.
const COVER_ALT: Record<string, string> = {
  "decompiler-desk": "Decompiler Desk compare view: a section-by-section comparison of two sample builds, with sizes, offsets and which sections changed",
  "drone-viewer": "Simulation: the drone replay viewer comparing a failed hover policy with a trained one, with a 3D flight view and the neural network's activity for each",
  "board-lab": "Board Lab: the Arduino Uno shown in 3D on the workbench, with a row of boards to pick from and a pin inspector on the right",
  "cell-explorer": "Cell Explorer: a see-through 3D animal cell with a quarter cut away, showing the nucleus, folded endoplasmic reticulum, a Golgi stack, mitochondria and lysosomes, beside a list of its parts and six cell-type buttons",
  "workflow-bench": "Workflow Bench with the \u201cIs this safe to publish?\u201d recipe loaded and run to step 4, each step explained in plain words and technically",
  "6starswanted": "6StarsWanted home page: a Grand Theft Auto VI fan site with a live headline strip, a search box and a phone mock-up of the news feed",
  "radar-delta": "Terminal output of Radar in delta mode, comparing now with a saved snapshot from 24 October and listing only the changed versions, Electron's bundled Node first",
  "health-home": "Health Bot home screen on its dark theme: a male body map beside an inbox of published studies, with a banner reading research and education only, not medical advice",
  "gamecast-3d": "Gamecast 3D field view of an American football field from a broadcast camera, with the line of scrimmage, arcs for the ball's path and camera buttons",
  "local-ops-router": "Terminal output of the Local Ops Router test run: 49 tests, all passed",
  "bitacora": "Terminal output of the Bit\u00e1cora test run: 82 tests passed, one Linux-only test left out",
  "publish-kit": "Terminal output of Publish Kit scanning a sample folder and reporting two findings in one file, without printing the secret",
  "swarm": "Sample scan: the Swarm Defense Mac health tab, listing firewall, update and signature checks from a test scan, with a note that nothing leaves the computer",
  "perspective": "Perspective globe view with story clusters",
  "wt-status": "Watchtower status board with one service in trouble",
  "novum": "Novum build screen with a task card and progress notes",
  "mc-office": "Mission Control office with the activity panel",
  "surveyor-cover": "Surveyor overview for a local copy of my Perspective desktop app: a green A grade, 93 out of 100, with severity cards showing 0 critical, 0 high and 0 medium",
  "pt-terminal-poster": "Recorded Surveyor run on a practice server",
  "quantum-lab-circuit": "Quantum lab on its light design: lab 2 of 82, Bell state entanglement, step 3 of 5, CNOT, with the lab list on the left and a two-qubit circuit showing H and CNOT",
  "prompt-builder": "Prompt Builder screen",
  "commute-compare": "Commute compare view: two recorded routes with times, distances, highway miles and toll estimates, and no street addresses"
};

const PILL: Record<string, string> = {
  Live: 'd96e6692', 'Working build': 'd1bc1787', 'In progress': 'd9b3f61d', Prototype: 'd9b3f61d',
  'Early stage': 'da42bad8', Paused: 'd0cf506b',
};
const STATE_TEXT = { done: 'done', progress: 'in progress', planned: 'planned' } as const;
const TOP_SKILLS = 10;

// A visible label on a cover that is a sample, not the owner's own data.
const COVER_CAPTION: Record<string, string> = { swarm: 'Sample scan' };

function Cover({ file }: { file: string }) {
  return (
    <div className="sc-thumb-box">
      <img
        className="sc-thumb"
        src={`/assets/${file}-640.webp`}
        srcSet={`/assets/${file}-640.webp 640w, /assets/${file}-1024.webp 1024w`}
        sizes="(max-width: 721px) calc(100vw - 108px), (max-width: 1059px) calc((100vw - 170px) / 2), 344px"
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

type Filters = { field: string | null; skill: string | null; status: string | null };

function fromAddress(): Filters {
  const q = new URLSearchParams(window.location.search);
  const f = (q.get('field') ?? '').toLowerCase();
  const field = FIELDS.find((n) => FIELD_SLUG[n] === f || n.toLowerCase() === f) ?? null;
  const sk = q.get('skill');
  const skill = sk && isFilterableSkill(sk) ? sk : null;
  const st = q.get('status');
  const status = STATUSES.find((s) => s.toLowerCase() === (st ?? '').toLowerCase()) ?? null;
  return { field, skill, status };
}

function toAddress(f: Filters) {
  const q = new URLSearchParams();
  if (f.field) q.set('field', FIELD_SLUG[f.field]);
  if (f.skill) q.set('skill', f.skill);
  if (f.status) q.set('status', f.status);
  const s = q.toString();
  window.history.replaceState(null, '', `${window.location.pathname}${s ? `?${s}` : ''}`);
}

function Card({ p, dPlain, dTech, onSkill }: { p: Project; dPlain: string; dTech: string; onSkill: (s: string) => void }) {
  return (
    <article className="d1c14708 pf-card" data-project={p.name}>
      {p.cover && COVER_ALT[p.cover] ? <Cover file={p.cover} /> : null}
      <div className="d151ed18">
        <h3 className="d8ff625c">{p.name}</h3>
        <span className={PILL[p.status] ?? 'da42bad8'}>{p.status}</span>
      </div>
      <p className="dd9d5489" style={{ display: dPlain }}>{p.plain}</p>
      <ul className="pf-features" aria-label={`${p.name}: what works`}>
        {p.features.map((f) => (
          <li key={f.text} className="pf-feature">
            <span className={`pf-dot pf-dot-${f.state}`} aria-hidden="true" />
            <span>
              {f.text}
              <span className="pf-sr">{` (${STATE_TEXT[f.state]})`}</span>
            </span>
          </li>
        ))}
      </ul>
      {p.stage ? (
        <dl className="pf-stage" aria-label={`${p.name}: by layer`}>
          {Object.entries(p.stage).map(([k, v]) => (
            <div key={k} className="pf-stage-row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {p.tech ? (
        <p className="dd5526a4" style={{ display: dTech }}>
          <span className="d49274d6">{'Under the hood: '}</span>
          {p.tech}
        </p>
      ) : null}
      <div className="pf-chips" aria-label={`${p.name}: skills`} role="group">
        {p.skills.slice(0, 5).map((s) => (
          <a
            key={s}
            className="pf-skill"
            href={skillHref(s)}
            onClick={(e) => { e.preventDefault(); onSkill(s); }}
          >
            {s}
            <span className="pf-sr">{' projects'}</span>
          </a>
        ))}
      </div>
      {!p.page && p.notes ? (
        <details className="pf-notes">
          <summary>{'Technical notes'}<span className="pf-sr">{` for ${p.name}`}</span></summary>
          <NotesBody name={p.name} />
          <Excerpts name={p.name} />
        </details>
      ) : null}
      {p.page || p.live ? (
        <div className="d9e4ca1d">
          {p.page ? <a className="db6c5ccd" href={slash(p.page)}>{`${linkLabel(p.page, 'Case study')} →`}</a> : null}
          {p.live ? <a className="db6c5ccd" href={slash(p.live)}>{`${linkLabel(p.live, 'Open live')} →`}</a> : null}
        </div>
      ) : null}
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
  const [f, setF] = useState<Filters>({ field: null, skill: null, status: null });
  const [more, setMore] = useState(false);

  useEffect(() => {
    const next = fromAddress();
    setF(next);
    if (next.skill && SKILL_COUNTS.findIndex(([s]) => s === next.skill) >= TOP_SKILLS) setMore(true);
  }, []);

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

  const match = (p: Project) =>
    (!f.field || p.field === f.field) && (!f.skill || p.skills.includes(f.skill)) && (!f.status || p.status === f.status);
  const shown = PROJECTS.filter(match);
  const fieldCount = (n: string) => PROJECTS.filter((p) => p.field === n).length;
  const statusCount = (n: string) => PROJECTS.filter((p) => p.status === n).length;
  const topSkills = SKILL_COUNTS.slice(0, TOP_SKILLS);
  const restSkills = SKILL_COUNTS.slice(TOP_SKILLS).sort((a, b) => a[0].localeCompare(b[0]));
  const visibleSkills = more ? [...topSkills, ...restSkills] : topSkills;
  const usedStatuses = STATUSES.filter((s) => statusCount(s) > 0);

  return (
    <main className="d4fa4e2c" id="main-content">
      {' '}
      <div className="de911df3">
        {' '}
        <h1 className="d4583b45">
          {'Everything I have built, '}
          <em className="d7adc4f6">{'finished or not.'}</em>
        </h1>{' '}
        <p className="d1fe1efe">
          {
            `${PROJECTS.length} projects, each with an honest label for how far along it is. Every card says what the project does in plain words, and what it is made of for readers who want the detail.`
          }
        </p>{' '}
        <div className="daa7e40d">
          <span className="d5b5dd0f">{'Show me'}</span>
          {[v.b0, v.b1, v.b2].map((b, i) => (
            <button key={i} className="dea7eda2" type="button" onClick={b.go} aria-pressed={b.on} style={{ color: b.fg, background: b.bg }}>
              {['Plain words', 'Technical detail', 'Both'][i]}
            </button>
          ))}
        </div>{' '}
      </div>{' '}
      <section className="d34f28c0" aria-label="What the labels mean">
        {' '}
        <p className="dc147a45">{'What the labels mean'}</p>{' '}
        <div className="d404e3b4">
          {usedStatuses.map((s) => (
            <div className="d70bc407" key={s}>
              <span className={PILL[s]}>{s}</span>
              <span className="d771d9d4">{STATUS_MEANING[s]}</span>
            </div>
          ))}
        </div>
        <ul className="pf-legend" aria-label="What the dots on a card mean">
          <li><span className="pf-dot pf-dot-done" aria-hidden="true" />{'Done'}</li>
          <li><span className="pf-dot pf-dot-progress" aria-hidden="true" />{'In progress'}</li>
          <li><span className="pf-dot pf-dot-planned" aria-hidden="true" />{'Planned'}</li>
        </ul>
      </section>{' '}
      <section className="pf-filters" id="project-filters" aria-label="Filter the projects">
        <div className="pf-row">
          <span className="pf-row-label" id="pf-l-field">{'Field'}</span>
          <div className="pf-chips" role="group" aria-labelledby="pf-l-field">
            <Chip label="All" count={PROJECTS.length} on={!f.field} onClick={() => set({ field: null })} />
            {FIELDS.map((n) => (
              <Chip key={n} label={n} count={fieldCount(n)} on={f.field === n} onClick={() => set({ field: n })} />
            ))}
          </div>
        </div>
        <div className="pf-row">
          <span className="pf-row-label" id="pf-l-skill">{'Skill'}</span>
          <div className="pf-chips" role="group" aria-labelledby="pf-l-skill">
            <Chip label="All" on={!f.skill} onClick={() => set({ skill: null })} />
            {visibleSkills.map(([s, n]) => (
              <Chip key={s} label={s} count={n} on={f.skill === s} onClick={() => set({ skill: s })} />
            ))}
            <button type="button" className="pf-chip pf-more" aria-expanded={more} onClick={() => setMore(!more)}>
              {more ? 'Fewer' : 'More'}
            </button>
          </div>
        </div>
        <div className="pf-row">
          <span className="pf-row-label" id="pf-l-status">{'Status'}</span>
          <div className="pf-chips" role="group" aria-labelledby="pf-l-status">
            <Chip label="All" on={!f.status} onClick={() => set({ status: null })} />
            {usedStatuses.map((s) => (
              <Chip key={s} label={s} count={statusCount(s)} on={f.status === s} onClick={() => set({ status: s })} />
            ))}
          </div>
        </div>
        <p className="pf-count" role="status">{`Showing ${shown.length} of ${PROJECTS.length}`}</p>
      </section>{' '}
      {FIELDS.map((name) => {
        const list = shown.filter((p) => p.field === name);
        if (!list.length) return null;
        const total = fieldCount(name);
        return (
          <section className="de911df3" key={name} id={FIELD_SLUG[name]} aria-labelledby={`h-${FIELD_SLUG[name]}`}>
            {' '}
            <div className="dae8cb97">
              <h2 className="d95f82c3" id={`h-${FIELD_SLUG[name]}`}>
                {name}
                <span className="pf-h-n">{list.length === total ? `${total}` : `${list.length} of ${total}`}</span>
              </h2>
              {FIELD_NOTES[name] ? <p className="d3f1bf2f pf-fieldnote">{FIELD_NOTES[name]}</p> : null}
            </div>{' '}
            <div className="d7492db2">
              {list.map((p) => (
                <Card key={p.name} p={p} dPlain={v.dPlain} dTech={v.dTech} onSkill={pickSkill} />
              ))}
            </div>
          </section>
        );
      })}
      <section className="da06cdf1">
        {' '}
        <div className="daab7eb6">
          <h2 className="d171750f">{'Want the story behind one of these?'}</h2>
          <p className="d7b33e72">
            {'Several of them have full case studies, and I am happy to walk through any other.'}
          </p>
        </div>{' '}
        <a className="d155711b" href="/#contact">
          {'Get in touch'}
        </a>{' '}
      </section>{' '}
    </main>
  );
}
