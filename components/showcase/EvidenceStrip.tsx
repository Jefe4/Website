import type { Evidence } from '@/lib/showcase';

// F8: four numbers under the hero. Every number was re-checked against the app on the "as of" date.
export default function EvidenceStrip({ data, label }: { data: Evidence; label: string }) {
  return (
    <section className="sc-wrap sc-evidence" aria-label={label}>
      <ul className="sc-ev-list">
        {data.items.map(([n, t]) => (
          <li className="sc-ev-item" key={t}>
            <span className="sc-ev-n">{n}</span>
            <span className="sc-ev-t">{t}</span>
          </li>
        ))}
      </ul>
      <p className="sc-ev-asof">{data.asOf}</p>
    </section>
  );
}
