'use client';
// Result view for the recruiter job match. Rendered only after the matcher chunk has loaded.
import { useState } from 'react';
import {
  ADAPTABILITY, FIELD_CHOICES, FIELD_VIEWS, FRONTIER_HIGHLIGHTS, QA,
  type MatchResult, type RequirementRow, type Bucket,
} from '@/lib/job-match';

const VERDICT: Record<string, { text: string; cls: string }> = {
  direct: { text: 'Direct match', cls: 'rm-b-shown' },
  related: { text: 'Related experience', cls: 'rm-b-rel' },
  notshown: { text: 'Not shown on this site', cls: 'rm-b-none' },
  info: { text: 'Good to know', cls: 'rm-b-info' },
  check: { text: 'Ask Jeffrey', cls: 'rm-b-check' },
};

const SITE = 'https://mynameisjeff.info';

export function AdaptabilityCard() {
  return (
    <section className="rm-card rm-adapt" id="adaptability" aria-labelledby="rm-adapt-h">
      <div>
        <p className="rm-kicker">{ADAPTABILITY.kicker}</p>
        <h2 className="rm-h3" id="rm-adapt-h">{ADAPTABILITY.title}</h2>
        <p className="rm-adapt-line">{ADAPTABILITY.line}</p>
      </div>
      <ul className="rm-mini">
        {ADAPTABILITY.points.map((p) => (
          <li key={p.text}>
            <span className="rm-tick" aria-hidden="true">✓</span>
            <div>{p.text}<span className="rm-p">{p.sub}</span></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Block({ title, note, children, id }: { title: string; note?: string; children: React.ReactNode; id?: string }) {
  return (
    <section className="rm-block" id={id}>
      <div className="rm-block-head">
        <h2 className="rm-h3">{title}</h2>
        {note ? <p>{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

function Rows({ rows }: { rows: RequirementRow[] }) {
  return (
    <div className="rm-req">
      <div className="rm-row rm-head" aria-hidden="true">
        <span>Requirement in the posting</span><span>Proof</span><span>Evidence</span>
      </div>
      {rows.map((r, i) => {
        const v = VERDICT[r.verdict];
        return (
          <div className="rm-row" key={i} data-verdict={r.verdict} data-concept={r.concept || ''}>
            <div className="rm-reqname">
              {r.label || r.text}
              {r.label ? <span className="rm-terms">In the posting: {r.text}</span> : null}
            </div>
            <div className="rm-proofs">
              {r.proofs.map((p, j) => (
                <div key={j}><span className="rm-src">{p.kind}</span><a href={p.href}>{p.text}</a></div>
              ))}
              {r.note ? <p className="rm-note">{r.note}</p> : null}
              {r.verdict === 'notshown' ? <p className="rm-note">Nothing on this site shows this yet.</p> : null}
            </div>
            <div><span className={'rm-badge ' + v.cls}>{v.text}</span></div>
          </div>
        );
      })}
    </div>
  );
}

export function QABlock({ relocation }: { relocation: boolean }) {
  return (
    <Block title="Questions recruiters ask" note="Pre-written answers from Jeffrey" id="qa">
      <div className="rm-qa">
        <div className="rm-qa-item" id="qa-auth">
          <h3>Are you authorized to work in the US? Do you have a security clearance?</h3>
          <p>{QA.auth}</p>
        </div>
        <div className="rm-qa-item" id="qa-start">
          <h3>When can you start?</h3>
          <p>{QA.start}</p>
        </div>
        <div className="rm-qa-item" id="qa-location">
          <h3>Where are you based? Would you relocate, and are you open to onsite, hybrid or remote work?</h3>
          <p>{QA.location}</p>
          {relocation ? <p className="rm-note">{QA.relocationNote}</p> : null}
        </div>
        <div className="rm-qa-item" id="qa-physical">
          <h3>Can you work shifts, nights, weekends or on-call? Can you lift and stand for long periods?</h3>
          <p>{QA.physical}</p>
        </div>
      </div>
    </Block>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="rm-btn-2"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          setDone(false);
        }
      }}
    >
      {done ? 'Copied' : label}
    </button>
  );
}

function proofLinks(r: MatchResult): { label: string; href: string }[] {
  const out: { label: string; href: string }[] = [];
  for (const p of r.projects) out.push({ label: p.name, href: SITE + p.href });
  for (const row of r.rows) {
    if (out.length >= 3) break;
    for (const p of row.proofs) {
      if (out.length >= 3) break;
      const href = p.href.startsWith('/') ? SITE + p.href : p.href;
      if (!out.some((o) => o.href === href) && !p.href.startsWith('/match/')) out.push({ label: p.kind === 'Résumé' ? 'Résumé' : p.text.split(':')[0], href });
    }
  }
  if (!out.some((o) => o.href.endsWith('.pdf'))) out.push({ label: 'Résumé', href: SITE + '/Jeffrey-Gomez-resume.pdf' });
  return out.slice(0, 3);
}

export function ContactAboutJob({ r }: { r: MatchResult }) {
  const role = [r.title, r.company && !r.title.toLowerCase().includes(r.company.toLowerCase()) ? r.company : ''].filter(Boolean).join(', ');
  const subject = role ? 'About the ' + role + ' role' : 'About a role on your team';
  const mailto = 'mailto:jeffgomez4010@gmail.com?subject=' + encodeURIComponent(subject);
  const fieldName = r.field ? r.field.label.replace(/^an? /, '') : 'technical';
  const direct = r.rows.filter((x) => x.verdict === 'direct' && x.label).map((x) => x.label!.toLowerCase());
  const strengths = direct.slice(0, 3);
  const links = proofLinks(r);
  const pitch =
    'I am Jeffrey Gomez, a datacenter technician with Akkodis on a Google data center assignment in Leesburg, Virginia, and a computer science student at Frostburg State University (expected June 2027). ' +
    (strengths.length ? 'For ' + fieldName + ', my work lines up with ' + strengths.join(', ') + '. ' : '') +
    'Across 42 projects in 6 fields, 25 are working builds or live. I am a US citizen, I can start within a few weeks or sooner, and I am open to onsite, hybrid and remote work. Résumé: ' + SITE + '/Jeffrey-Gomez-resume.pdf';
  const forward =
    'Jeffrey Gomez could be worth a look for ' + (role || 'this role') + '. He is a datacenter technician with Akkodis on a Google data center assignment, doing component-level replacement, ticket troubleshooting, rack work and ethernet and fiber cabling, and he is finishing a computer science degree at Frostburg State University (expected June 2027). ' +
    'He is a US citizen and does not have a security clearance. Proof: ' + links.map((l) => l.label + ' ' + l.href).join(' · ');
  return (
    <Block title="Contact Jeffrey about this job" note="Nothing is sent from this page. Your mail app opens only if you choose." id="contact-job">
      <div className="rm-card rm-contact">
        <div className="rm-actions">
          <a className="rm-btn" href={mailto}>Email Jeffrey about this job</a>
          <CopyButton text="jeffgomez4010@gmail.com" label="Copy email address" />
        </div>
        <p className="rm-note">The email subject is “{subject}”. The job description itself is never put in the email link.</p>
        <div className="rm-copy">
          <h3>One-paragraph pitch</h3>
          <p data-copy="pitch">{pitch}</p>
          <CopyButton text={pitch} label="Copy the pitch" />
        </div>
        <div className="rm-copy">
          <h3>Note a recruiter can forward to a hiring manager</h3>
          <p data-copy="forward">{forward}</p>
          <CopyButton text={forward} label="Copy the note" />
        </div>
      </div>
    </Block>
  );
}

export function FieldButtons({ current }: { current?: string | null }) {
  return (
    <div className="rm-fields" role="group" aria-label="Field views">
      <span className="rm-fields-label">No job description? Open a field view:</span>
      {FIELD_VIEWS.map((f) => (
        <a key={f.slug} className="rm-chip" href={'/for/' + f.slug + '/'} aria-current={current === f.field ? 'page' : undefined}>{f.name}</a>
      ))}
    </div>
  );
}

export default function MatchResults({
  r, mode, onField, detected,
}: {
  r: MatchResult;
  mode: 'full' | 'short';
  onField?: (id: string | null) => void;
  detected?: string | null;
}) {
  if (r.empty) return null;
  const buckets: { id: Bucket; title: string }[] = [
    { id: 'required', title: 'Required' },
    { id: 'preferred', title: 'Preferred' },
    { id: 'other', title: 'Other lines in the posting' },
  ];
  const fieldLabel = r.field ? 'Looks like ' + r.field.label : 'No field recognised';
  const nothing = !r.rows.length && !r.projects.length;

  const summary = (
    <div className="rm-card rm-summary" role="status">
      <span className="rm-field">{r.clinical ? 'Looks like a clinical role' : fieldLabel}</span>
      {r.rows.length ? (
        <div className="rm-stats">
          <div className="rm-stat"><b>{r.counts.direct}</b><span>direct matches</span></div>
          <div className="rm-stat"><b>{r.counts.related}</b><span>related experience</span></div>
          <div className="rm-stat"><b>{r.counts.notshown}</b><span>not shown on this site</span></div>
          {r.projects.length ? <div className="rm-stat"><b>{r.projects.length}</b><span>projects pinned</span></div> : null}
        </div>
      ) : null}
      {r.relocation || r.outOfArea ? (
        <div className="rm-rel rm-reloc">
          <b>Location and relocation</b>
          <p>Based in Arlington, VA. Open to relocation depending on the job and state.</p>
          <p className="rm-note">{QA.relocationNote}</p>
        </div>
      ) : null}
      {onField && r.rows.length + r.projects.length >= 0 ? (
        <label className="rm-change">
          Not the right field? Change it:{' '}
          <select value={r.field?.id || ''} onChange={(e) => onField(e.target.value || null)}>
            <option value="">{detected ? 'Use the detected field' : 'Choose a field'}</option>
            {FIELD_CHOICES.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
          </select>
        </label>
      ) : null}
      <p className="rm-note">Each requirement is marked Direct match, Related experience or Not shown on this site. This is a word match, not an AI model, so it can miss things a person would see. There is no percentage score.</p>
      <div className="rm-actions">
        <a className="rm-btn-2" href="/Jeffrey-Gomez-resume.pdf">Download résumé (PDF)</a>
        <a className="rm-btn-2" href="/#contact">Contact Jeffrey</a>
      </div>
    </div>
  );

  if (mode === 'short') {
    const top = r.rows.filter((x) => x.verdict === 'direct').slice(0, 3);
    return (
      <div className="rm-short-result">
        {summary}
        <AdaptabilityCard />
        {r.clinical ? <p className="rm-note">This site shows general facts for clinical roles, not project matches.</p> : null}
        {top.length ? (
          <ul className="rm-mini">
            {top.map((x, i) => (
              <li key={i}><span className="rm-tick" aria-hidden="true">✓</span><div>{x.label || x.text}<span className="rm-p">{x.proofs[0] ? x.proofs[0].kind + ': ' + x.proofs[0].text : ''}</span></div></li>
            ))}
          </ul>
        ) : null}
        <p className="rm-note">The full match, with required and preferred requirements, the reordered résumé and the most relevant projects, is below.</p>
      </div>
    );
  }

  return (
    <div className="rm-results">
      {summary}
      {nothing && !r.clinical ? (
        <div className="rm-card">
          <h2 className="rm-h3">Nothing in that text matched evidence on this site.</h2>
          <p>That does not mean there is no fit. This check only matches words it knows. You can still read the résumé, browse the projects, or ask Jeffrey directly.</p>
        </div>
      ) : null}
      {r.frontier ? (
        <section className="rm-card rm-spot" id="novum-spotlight">
          <div className="rm-spot-img">
            <img src="/assets/novum-640.webp" srcSet="/assets/novum-640.webp 640w, /assets/novum-1024.webp 1024w" sizes="(max-width: 819px) 100vw, 480px" alt="Novum build screen with a task card, progress notes and a terminal panel" width={1024} height={640} loading="lazy" />
          </div>
          <div>
            <p className="rm-kicker">Spotlight for frontier AI roles</p>
            <h2 className="rm-h3">Novum: a desk for local AI models on my Mac</h2>
            <p>An Electron app where a small local model plans and a larger one does the work, through Ollama or MLX, with a turn cap and a rewind for every step. The installed Mac app adds a Design board, an app dock and a local training and benchmarks bench.</p>
            <p className="rm-note">Working build, installed on my Mac. Paid cloud models are optional and off by default.</p>
            <div className="rm-actions"><a className="rm-btn" href="/work/novum/">Open the Novum case study →</a></div>
          </div>
        </section>
      ) : null}
      {r.frontier ? (
        <Block title="Highlights across everything" note="A short tour of my strongest work, for a frontier AI recruiter.">
          <div className="rm-related rm-high">
            {FRONTIER_HIGHLIGHTS.map((h) => (
              <div className="rm-rel" key={h.name}><b>{h.name}</b><p>{h.line} <a className="rm-link" href={h.href}>Open →</a></p></div>
            ))}
          </div>
        </Block>
      ) : null}
      <AdaptabilityCard />
      {r.clinical ? (
        <p className="rm-note">This site shows general facts for clinical roles, not project matches.</p>
      ) : null}
      {r.rows.length ? (
        <Block title="Requirements with evidence" note="Each line links to the résumé, a project or a Q&A answer.">
          {buckets.map((b) => {
            const rows = r.rows.filter((x) => x.bucket === b.id);
            if (!rows.length) return null;
            return (
              <div key={b.id} className="rm-bucket" data-bucket={b.id}>
                <h3 className="rm-bucket-h">{b.title}</h3>
                <Rows rows={rows} />
              </div>
            );
          })}
        </Block>
      ) : null}
      {r.related.length ? (
        <Block title="Related experience" note="Transferable proof from real work. Not direct experience in this field.">
          {r.relatedNote ? <p className="rm-note">{r.relatedNote}</p> : null}
          <div className="rm-related">
            {r.related.map((c) => (
              <div className="rm-rel" key={c.label}><b>{c.label} <span className="rm-badge rm-b-rel">Related experience</span></b><p>{c.text} <a className="rm-link" href={c.href}>Open →</a></p></div>
            ))}
          </div>
        </Block>
      ) : null}
      {!r.clinical && (r.bullets.length || r.skills.length) ? (
        <Block title="Résumé, reordered for this job" note="The same bullets, most relevant first. The master résumé stays the only PDF.">
          <div className="rm-two">
            <div className="rm-resume">
              <ol className="rm-ol">
                {r.bullets.map((b) => <li key={b.text}>{b.text} <b className="rm-n">{b.job}</b></li>)}
              </ol>
            </div>
            <div className="rm-skills">
              {r.skills.map((s, i) => <span key={s} className={'rm-skill' + (i > 5 ? ' rm-skill-2' : '')}>{s}</span>)}
            </div>
          </div>
        </Block>
      ) : null}
      {r.projects.length ? (
        <Block title="Most relevant projects, pinned to the top" note={r.field ? 'Each card shows how the project relates to ' + r.field.label.replace(/^an? /, '') + '.' : undefined}>
          <div className="rm-cards">
            {r.projects.map((p, i) => (
              <article className="rm-pc" key={p.name}>
                <div className="la-frame">
                  {p.cover ? <img src={'/assets/' + p.cover + '-640.webp'} alt={p.name + ' cover'} width={640} height={400} loading="lazy" /> : <div className="rm-plate"><span>{p.field}</span><b>{p.name}</b></div>}
                </div>
                <div className="rm-pc-body">
                  <div className="rm-pc-top"><h3>{p.name}</h3><span className="rm-pin">#{i + 1} for this job</span></div>
                  {p.angle ? <p className="rm-angle"><small>{p.angleLabel}</small>{p.angle}</p> : <p className="rm-why">{p.plain}</p>}
                  {p.why.length ? <p className="rm-why">Matched: {p.why.join(', ').toLowerCase()}</p> : null}
                  <a className="rm-link" href={p.href}>{p.href === '/projects/' ? 'All projects' : 'Project page'} →</a>
                </div>
              </article>
            ))}
          </div>
        </Block>
      ) : null}
      <QABlock relocation={true} />
      <ContactAboutJob r={r} />
    </div>
  );
}
