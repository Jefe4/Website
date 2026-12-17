'use client';
// Selected Work cards, loaded only when the full list is first opened (17 Dec 2026). The 45 cards used to be rendered into
// the home page at build time, which roughly tripled the page HTML (and its inline data) on every first load. Now the page
// ships an empty grid, and this module, with the project data, is fetched on the first "See all 40 projects" click or
// "Show in Selected work". The markup is the same as the build-time cards were.
import { DASH_COPY as C, WORK_ITEMS, slug, type WorkItem } from '@/lib/skills';
import { PILL } from './WorkExplorer';

function StatusBadge({ planned, status }: { planned?: boolean; status: string }) {
  if (planned) return <span className="sw-badge sw-badge-planned">{C.plannedBadge}</span>;
  return <span className={'sw-badge ' + (PILL[status] ?? 'sw-s-early')}>{status}</span>;
}

function Card({ p }: { p: WorkItem }) {
  const field = p.planned ? C.plannedField : p.field;
  return (
    <li
      className={'sw-card' + (p.planned ? ' sw-planned' : '')}
      id={'sw-' + slug(p.name)}
      data-name={p.name}
      data-field={field}
      data-status={p.status}
      data-top={p.top ? '1' : undefined}
      data-planned={p.planned ? '1' : undefined}
      tabIndex={-1}
    >
      <div className="sw-thumb" aria-hidden="true">
        {p.cover ? (
          <img src={'/assets/' + p.cover + '-640.webp'} width={640} height={400} loading="lazy" decoding="async" alt="" />
        ) : p.planned ? (
          <span className="sw-ph"><b>{C.plannedThumb}</b>{C.plannedThumbSub}</span>
        ) : (
          <span className="sw-ph"><b>{p.name}</b>{p.field}</span>
        )}
      </div>
      <div className="sw-body">
        <p className="sw-field">
          {field}
          {p.top ? <span className="sw-top">{' · ' + C.topBadge}</span> : null}
        </p>
        <h3 className="sw-name">{p.name}</h3>
        <StatusBadge planned={p.planned} status={p.status} />
        <p className="sw-plain">{p.plain}</p>
        <p className="sw-links">
          {p.planned ? (
            <span className="sw-none">{C.plannedNoProof}</span>
          ) : p.links.length ? (
            p.links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label + ' →'}
                <span className="pf-sr">{': ' + p.name}</span>
              </a>
            ))
          ) : (
            <span className="sw-none">{C.noPage}</span>
          )}
        </p>
      </div>
    </li>
  );
}

/** Renders every card into the empty grid and resolves once they are in the page. */
export async function mountCards(grid: HTMLElement) {
  const [{ createRoot }, { flushSync }] = await Promise.all([import('react-dom/client'), import('react-dom')]);
  const root = createRoot(grid);
  flushSync(() => root.render(WORK_ITEMS.map((p) => <Card key={p.name} p={p} />)));
}
