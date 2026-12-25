'use client';
// Selected Work cards, loaded only when the full list is first opened (17 Dec 2026).
import { DASH_COPY as C, WORK_ITEMS, slug, type WorkItem } from '@/lib/skills';
import { PILL } from './WorkExplorer';

const PLATE_SUB: Record<string, string> = {
  "Grid Down": "Offline · no internet",
  "Dog Watchdog": "Camera + ESP32 dispenser",
  "Roku cleanup kit": "Local device control",
  "DMV Iron Desk": "Floor maps + work orders",
  "iOS Health app": "On-device iOS companion",
  "System Check": "Machine health checks",
};

function initials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function StatusBadge({ planned, status }: { planned?: boolean; status: string }) {
  if (planned) return <span className="sw-badge sw-badge-planned">{C.plannedBadge}</span>;
  return <span className={"sw-badge " + (PILL[status] ?? "sw-s-early")}>{status}</span>;
}

function Card({ p }: { p: WorkItem }) {
  const field = p.planned ? C.plannedField : p.field;
  return (
    <li
      className={"sw-card" + (p.planned ? " sw-planned" : "")}
      id={"sw-" + slug(p.name)}
      data-name={p.name}
      data-field={field}
      data-status={p.status}
      data-top={p.top ? '1' : undefined}
      data-planned={p.planned ? '1' : undefined}
      tabIndex={-1}
    >
      <div className="sw-thumb" aria-hidden="true">
        {p.cover ? (
          <img
            src={'/assets/' + p.cover + '-640.webp'}
            srcSet={'/assets/' + p.cover + '-640.webp 640w, /assets/' + p.cover + '-1024.webp 1024w'}
            sizes="(max-width: 719px) calc(100vw - 48px), 340px"
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
            alt=""
          />
        ) : p.planned ? (
          <span className="sw-ph"><b>{C.plannedThumb}</b>{C.plannedThumbSub}</span>
        ) : (
          <span className="sw-ph sw-plate" data-mono={initials(p.name)}>
            <span className="sw-plate-k">{p.field}</span>
            <b>{p.name}</b>
            <span className="sw-plate-s">{PLATE_SUB[p.name] ?? p.status}</span>
          </span>
        )}
      </div>
      <div className="sw-body">
        <p className="sw-field">
          {field}
          {p.top ? <span className="sw-top">{" · " + C.topBadge}</span> : null}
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
                <span className="pf-sr">{": " + p.name}</span>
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