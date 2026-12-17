import { FIELDS, STATUSES, STATUS_MEANING, PROJECTS } from '@/lib/portfolio';
import { DASH_COPY as C, WORK_ITEMS, PLANNED } from '@/lib/skills';
import WorkExplorerClient from './WorkExplorerClient';

// Selected Work explorer (17 Dec 2026): today's top 8 stay as the default tiles above; "See all 40 projects" opens this
// grid of every project in the same section, with field and status chips, search, a grid or list view and status badges.
// The filters and labels are rendered at build time; the cards are added on first open (WorkCards.tsx); the small client
// part shows, hides and filters them. Without JavaScript the button
// is a plain link to /projects/. All label copy (data/skills-dashboard.json) was approved by Jeffrey on 2026-12-17.
export const PILL: Record<string, string> = {
  Live: 'sw-s-live', 'Working build': 'sw-s-build', 'In progress': 'sw-s-prog', Prototype: 'sw-s-prog', 'Early stage': 'sw-s-early', Paused: 'sw-s-paused',
};

export function StatusBadge({ planned, status }: { planned?: boolean; status: string }) {
  if (planned) return <span className="sw-badge sw-badge-planned">{C.plannedBadge}</span>;
  return <span className={'sw-badge ' + (PILL[status] ?? 'sw-s-early')}>{status}</span>;
}

const Chip = ({ kind, value, label, n, planned }: { kind: 'field' | 'status'; value: string; label: string; n: number; planned?: boolean }) => (
  <button type="button" className={'sw-chip' + (planned ? ' sw-chip-planned' : '')} data-kind={kind} data-value={value} aria-pressed={value === '' ? 'true' : 'false'}>
    {label}
    <span className="sw-n">{n}</span>
  </button>
);

export default function WorkExplorer() {
  const real = WORK_ITEMS.filter((w) => !w.planned);
  const total = PROJECTS.length;
  const used = STATUSES.filter((s) => real.some((p) => p.status === s));
  return (
    <div className="sw-wrap">
      <p className="sw-see-row">
        <a className="sw-see" href="/projects/" data-sw-see aria-controls="sw-all" aria-expanded="false">
          {C.seeAll}
        </a>
        <span className="sw-see-note">{C.plannedCount.replace('{k}', String(PLANNED.length))}</span>
      </p>
      <div className="sw-x" id="sw-all" hidden data-total={total}>
        <p className="sw-intro">{C.workIntroAll}</p>
        <div className="sw-filters">
          <div className="sw-frow">
            <span className="sw-flabel" id="sw-l-field">{C.fieldLabel}</span>
            <div className="sw-chips" role="group" aria-labelledby="sw-l-field">
              <Chip kind="field" value="" label={C.all} n={total} />
              {FIELDS.map((f) => <Chip key={f} kind="field" value={f} label={f} n={real.filter((p) => p.field === f).length} />)}
              <Chip kind="field" value={C.plannedField} label={C.plannedField} n={PLANNED.length} planned />
            </div>
          </div>
          <div className="sw-frow">
            <span className="sw-flabel" id="sw-l-status">{C.statusLabel}</span>
            <div className="sw-chips" role="group" aria-labelledby="sw-l-status">
              <Chip kind="status" value="" label={C.all} n={total} />
              {used.map((s) => <Chip key={s} kind="status" value={s} label={s} n={real.filter((p) => p.status === s).length} />)}
            </div>
          </div>
          <div className="sw-frow">
            <label className="sw-flabel" htmlFor="sw-q">{C.searchLabel}</label>
            <input className="sw-search" id="sw-q" type="search" placeholder={C.searchPlaceholder} autoComplete="off" />
          </div>
        </div>
        <div className="sw-countrow">
          <p className="sw-count" role="status" aria-live="polite" data-tpl={C.count} data-tpl-planned={C.countPlanned} />
          <div className="sw-tools">
            <button type="button" className="sw-chip" data-sw-top>{C.showTop}</button>
            <div className="sw-view" role="group" aria-label={C.viewLabel}>
              <button type="button" data-view="grid" aria-pressed="true">{C.grid}</button>
              <button type="button" data-view="list" aria-pressed="false">{C.list}</button>
            </div>
          </div>
        </div>
        <details className="sw-legend">
          <summary>{C.legendSummary}</summary>
          <ul>
            {used.map((s) => (
              <li key={s}><StatusBadge status={s} />{' ' + STATUS_MEANING[s]}</li>
            ))}
            <li><StatusBadge planned status="In progress" />{' ' + C.plannedLegend}</li>
          </ul>
        </details>
        {/* The cards are added by WorkCards.tsx the first time the list opens (smaller first load). */}
        <ul className="sw-grid" data-view="grid" />
        <p className="sw-empty" hidden>{C.empty}</p>
      </div>
      <WorkExplorerClient />
    </div>
  );
}
