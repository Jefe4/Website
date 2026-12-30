import { projectByName } from '@/lib/portfolio';
import '@/app/recruiter-match.css';

// Result-first header (Dec 30, 2026). Every line is copied from facts already on the site:
// the project's plain description, its "My role" line where the case study has one, its tools,
// the first thing listed as working, and its status. Nothing new is claimed.
const MY_PART: Record<string, string> = {
  Commute: 'The way-home idea, the highway-against-side-streets slider, and the rule that addresses and precise coordinates never leave the machine',
  'Mission Control': 'I wrote the rules the agents follow: the approval tiers, the chain of command and the usage limits',
  Novum: 'The Brain and Body idea of pairing a small model with a large one, the lesson-a-day coach, and the rule that it must work with no cloud credits',
  PenTesting: 'The scope: find and report only, never exploit, and only on software I own',
  Perspective: 'The idea and the screens, which news sources to trust, and the rule that it needs no account and tracks nothing',
  'Quantum lab': 'The choice of topics, the small-step lab format, and the rule that every lab has tests',
  Watchtower: 'The two questions it answers, which sources count as official, and the rule that every item shows where it came from',
};

const DISCLOSURE = 'AI agents wrote most of the code under my direction. I decide what gets built and I approve anything that ships.';

export default function ResultFirst({ name, drawer = false, dPlain, dTech }: { name: string; drawer?: boolean; dPlain?: string; dTech?: string }) {
  const p = projectByName(name);
  if (!p) return null;
  const done = (p.features || []).find((f) => f.state === 'done');
  const rows: [string, string][] = [];
  if (p.plain) rows.push(['Problem', p.plain]);
  if (MY_PART[name]) rows.push(['My part', MY_PART[name]]);
  else rows.push(['My part', 'I decide what gets built and I approve anything that ships.']);
  if (p.tech) rows.push(['Tools', p.tech.replace(/\s*The hosted version is called [^.\n]*\.?/, '')]);
  if (done) rows.push(['Result', done.text]);
  if (p.status) rows.push(['Status', p.status]);
  return (
    <aside className={drawer ? 'rf rf-drawer' : 'rf'} aria-label={name + ': at a glance'}>
      <dl className="rf-dl">
        {rows.map(([k, v]) => (
          <div key={k} className="rf-row" style={{ display: (k === 'Problem' && dPlain === 'none') || (k === 'Tools' && dTech === 'none') ? 'none' : 'contents' }}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

