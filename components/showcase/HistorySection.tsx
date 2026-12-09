// Addendum 13: "How it looked over time". A dated strip of real pictures, oldest first, and a then / now
// compare for each screen that has more than one dated picture. Pictures live in /assets/history/<slug>/.
// Old pictures are shown as they were; nothing is redrawn.
import ThenNow, { type Shot } from '@/components/showcase/ThenNow';

export type HistoryItem = { date: string; caption: string; image: string; alt: string; width: number; height: number; sizes: number[]; screen?: string };

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const label = (d: string) => { const [y, m, day] = d.split('-').map(Number); return `${day} ${MONTHS[m - 1]} ${y}`; };
const file = (it: HistoryItem, w: number) => `/assets/history/${it.image}-${w}.webp`;
const set = (it: HistoryItem) => it.sizes.map((w) => `${file(it, w)} ${w}w`).join(', ');
const shot = (it: HistoryItem): Shot => ({ date: it.date, label: label(it.date), src: file(it, it.sizes[it.sizes.length - 1]), srcSet: set(it), width: it.width, height: it.height, alt: it.alt });

export default function HistorySection({ items, note }: { items: HistoryItem[]; note?: string }) {
  const screens = [...new Set(items.filter((i) => i.screen).map((i) => i.screen as string))];
  const pairs = screens
    .map((s) => items.filter((i) => i.screen === s))
    .filter((g) => g.length > 1)
    .map((g) => [g[0], g[g.length - 1]] as const);
  return (
    <section className="sc-section" id="history" aria-labelledby="history-h">
      <div className="sc-head">
        <h2 className="sc-h2" id="history-h">How it looked over time</h2>
        <p className="sc-sub">Real screenshots, oldest first. Each date is the day the picture was added to this site.{note ? ` ${note}` : ''}</p>
      </div>
      <ol className="hi-strip">
        {items.map((it) => (
          <li className="hi-item" key={it.image}>
            <a className="hi-tile" href={file(it, it.sizes[it.sizes.length - 1])}>
              <img src={file(it, it.sizes[0])} width={it.sizes[0]} height={Math.round((it.sizes[0] * it.height) / it.width)} loading="lazy" decoding="async" alt={it.alt} />
            </a>
            <p className="hi-cap"><time className="hi-date" dateTime={it.date}>{label(it.date)}</time> {it.caption}</p>
          </li>
        ))}
      </ol>
      {pairs.map(([a, b], i) => (
        <div className="hi-compare" key={a.image}>
          <h3 className="hi-h3">{`Then and now: ${a.screen}`}</h3>
          <ThenNow then={shot(a)} now={shot(b)} id={`then-now-${i + 1}`} />
        </div>
      ))}
    </section>
  );
}
