'use client';
// F7: a grid of real screenshots. Each tile is a link to the large picture, so it works without
// JavaScript. With JavaScript it opens a dialog with Back, Next, the arrow keys and Escape,
// and focus goes back to the tile on close.
import { useEffect, useRef, useState } from 'react';
import type { Sheet } from '@/lib/showcase';
import { stillSet } from '@/lib/showcase';

export default function ContactSheet({ data, id }: { data: Sheet; id: string }) {
  const [cur, setCur] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement | null>(null);
  const tiles = useRef<(HTMLAnchorElement | null)[]>([]);
  const last = useRef(0);
  const n = data.items.length;

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (cur !== null && !d.open) d.showModal();
  }, [cur]);

  const open = (i: number) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    last.current = i;
    setCur(i);
  };
  const close = () => dlg.current?.close();
  const onClose = () => { const i = last.current; setCur(null); tiles.current[i]?.focus(); };
  const go = (d: number) => setCur((c) => { const v = ((c ?? 0) + d + n) % n; last.current = v; return v; });
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };
  const it = cur === null ? null : data.items[cur];
  const num = (i: number) => String(i + 1).padStart(2, '0');

  return (
    <div className="sc-sheet" id={id}>
      <ul className="sc-sheet-grid">
        {data.items.map((x, i) => (
          <li key={x.image}>
            <a ref={(el) => { tiles.current[i] = el; }} className="sc-sheet-tile" href={`/assets/${x.image}-1440.webp`} onClick={open(i)}>
              <img src={`/assets/${x.image}-640.webp`} width={640} height={Math.round((640 * data.height) / data.width)} loading="lazy" decoding="async" alt={x.alt} />
              <span className="sc-sheet-cap">{`${num(i)} · ${x.caption}`}</span>
            </a>
          </li>
        ))}
      </ul>
      <dialog ref={dlg} className="sc-dialog" aria-labelledby={`${id}-dlg-cap`} onClose={onClose} onKeyDown={onKey}>
        {it && cur !== null && (
          <div className="sc-dialog-body">
            <img src={`/assets/${it.image}-1440.webp`} srcSet={stillSet(it.image)} sizes="(max-width: 1240px) 94vw, 1200px" width={data.width} height={data.height} alt={it.alt} />
            <div className="sc-dialog-bar">
              <p id={`${id}-dlg-cap`} className="sc-dialog-cap" aria-live="polite">{`${num(cur)} of ${n} · ${it.caption}`}</p>
              <div className="sc-row">
                <button type="button" className="sc-btn" onClick={() => go(-1)}><span aria-hidden="true">← </span>Back</button>
                <button type="button" className="sc-btn" onClick={() => go(1)}>Next<span aria-hidden="true"> →</span></button>
                <button type="button" className="sc-btn sc-btn-dark" onClick={close} autoFocus>Close</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
