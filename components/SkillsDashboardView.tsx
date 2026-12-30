'use client';
import { ADAPTABILITY } from '@/lib/job-match';
import '@/app/recruiter-match.css';
import { DASH_COPY as C, SKILL_DASH, DASH_JOBS, PLANNED, workItem, type Skill } from '@/lib/skills';
import { StatusBadge } from './WorkExplorer';
import SkillsDashboardClient from './SkillsDashboardClient';

// Experience skills dashboard (17 Dec 2026), under the job list. Each skill: where it was used, a "what I learned"
// line (copy approved by Jeffrey on 2026-12-17), and the proof to check it, read from data/skills-dashboard.json. The underlined skill name opens a popover (a bottom
// sheet on phones) listing the projects that show it; the client part builds it from the proof list already on the page.
// Folded, a skill shows where, what I learned and the proof names; Details opens the full proof lines and the planned items.
// On phones a folded skill shows only its name. This view is mounted by SkillsDashboardLoader.tsx after the page has
// loaded, so its markup and data are not part of the first load; without JavaScript the loader shows a link instead.
const isJob = (src: string) => DASH_JOBS.includes(src);
const plural = (n: number) => n + ' ' + (n === 1 ? C.projectOne : C.projectMany);

function SkillRow({ s }: { s: Skill }) {
  const nProjects = s.evidence.filter((e) => e.kind === 'project').length;
  const body = 'sd-b-' + s.id;
  // When every place is also a proof below, the folded row lets the proof names say where; Details still shows the list.
  const whereSame = s.where.every((w) => s.evidence.some((e) => e.src === w));
  return (
    <div className="sd-skill" id={'skill-' + s.id}>
      <div className="sd-shead">
        <button type="button" className="sd-name" data-skill={s.id} aria-haspopup="dialog" aria-expanded="false" aria-controls="sd-pop">
          {s.name}
        </button>
        <span className="sd-count">{nProjects ? plural(nProjects) : C.jobExperience}</span>
        {s.planned.length ? <span className="sd-fcount">{C.plannedCount.replace('{k}', String(s.planned.length))}</span> : null}
        <button type="button" className="sd-more" aria-expanded="false" aria-controls={body}>
          {C.details}
          <span className="pf-sr">{': ' + s.name}</span>
        </button>
      </div>
      <dl className="sd-body" id={body}>
        <dt className={whereSame ? 'sd-full' : undefined}>{C.where}</dt>
        <dd className={whereSame ? 'sd-full' : undefined}>
          <ul className="sd-where">
            {s.where.map((w) => {
              const p = workItem(w);
              return <li key={w}>{w}<span className="sd-kind">{p ? ' · ' + C.project + ' · ' + p.status : ' · ' + C.job}</span></li>;
            })}
          </ul>
        </dd>
        <dt>{C.learned}</dt>
        <dd><span className="sd-draft">{s.learned}</span></dd>
        <dt>{C.validate}</dt>
        <dd>
          <p className="sd-proofline">
            {s.evidence.map((e, i) => {
              const p = e.kind === 'project' ? workItem(e.src) : undefined;
              return (
                <span key={e.src}>
                  {i ? ' · ' : ''}
                  {p && p.links[0] ? <a href={p.links[0].href}>{e.src}</a> : e.src}
                  {p ? '' : isJob(e.src) ? ' (' + C.job.toLowerCase() + ')' : ''}
                </span>
              );
            })}
          </p>
          <ul className="sd-proof">
            {s.evidence.map((e) => {
              const p = e.kind === 'project' ? workItem(e.src) : undefined;
              return (
                <li key={e.src} data-name={p ? p.name : undefined}>
                  <span className="sd-ptop">
                    {p && p.links[0] ? <a className="sd-pname" href={p.links[0].href}>{e.src}</a> : <b className="sd-pname">{e.src}</b>}
                    {p ? <StatusBadge status={p.status} /> : isJob(e.src) ? <span className="sw-badge sw-s-job">{C.job}</span> : null}
                  </span>
                  <span className="sd-ptext">{e.proof}</span>
                  {p && p.links.length > 1 ? (
                    <span className="sd-plinks">
                      {p.links.slice(1).map((l) => <a key={l.href} href={l.href}>{l.label + ' →'}<span className="pf-sr">{': ' + p.name}</span></a>)}
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </dd>
        {s.planned.length ? (
          <>
            <dt className="sd-full">{C.coming}</dt>
            <dd className="sd-full">
              <ul className="sd-planned">
                {s.planned.map((n) => (
                  <li key={n} data-name={n}>
                    <span className="sd-ptop"><b className="sd-pname">{n}</b><StatusBadge planned status="In progress" /></span>
                    <span className="sd-ptext sd-pl-note">{C.plannedPopover}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </>
        ) : null}
      </dl>
    </div>
  );
}

export default function SkillsDashboardView() {
  const nSkills = SKILL_DASH.reduce((a, g) => a + g.skills.length, 0);
  return (
    <div className="sd" id="skills-dashboard">
      <h3 className="sd-h">{C.dashHeading}</h3>
      <div className="sd-intro">
        <p className="sd-hint">{C.dashHint}</p>
        <ul className="sd-stats">
          <li><b>{nSkills}</b>{C.statSkills}</li>
          <li><b>{SKILL_DASH.length}</b>{C.statGroups}</li>
          <li><b>{DASH_JOBS.length}</b>{C.statJobs}</li>
          <li className="sd-stat-planned"><b>{PLANNED.length}</b>{C.statPlanned}</li>
        </ul>
      </div>
      <section className="rm-card rm-adapt sd-headline" id="adaptability" aria-labelledby="sd-adapt-h">
        <div>
          <p className="rm-kicker">{ADAPTABILITY.kicker}</p>
          <h4 className="rm-h3" id="sd-adapt-h">{ADAPTABILITY.title}</h4>
          <p className="rm-adapt-line">{ADAPTABILITY.line}</p>
        </div>
        <ul className="rm-mini">
          {ADAPTABILITY.points.map((pt) => (
            <li key={pt.text}>
              <span className="rm-tick" aria-hidden="true">✓</span>
              <div>{pt.text}<span className="rm-p">{pt.sub}</span></div>
            </li>
          ))}
        </ul>
      </section>
      <div className="sd-groups">
        {SKILL_DASH.map((g, i) => (
          <section className="sd-group" key={g.group} aria-labelledby={'sd-g' + i}>
            <h4 className="sd-gh" id={'sd-g' + i}>{g.group}<span className="sd-gn">{g.skills.length + ' ' + C.statSkills}</span></h4>
            {g.skills.map((s) => <SkillRow key={s.id} s={s} />)}
          </section>
        ))}
      </div>
      <div className="sd-pop" id="sd-pop" role="dialog" aria-modal="false" aria-labelledby="sd-pop-h" hidden data-show-label={C.showInWork}>
        <button type="button" className="sd-close" aria-label={C.close}>×</button>
        <p className="sd-pop-h" id="sd-pop-h" />
        <p className="sd-pop-sub" />
        <div className="sd-pop-body" />
      </div>
      <div className="sd-sheet-bg" hidden />
      <SkillsDashboardClient />
    </div>
  );
}
