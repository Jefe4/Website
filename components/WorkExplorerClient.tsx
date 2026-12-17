'use client';
// Selected Work explorer behaviour (17 Dec 2026): See all 40 opens the full grid in place; chips, search and the view switch
// only set hidden and aria-pressed on markup rendered at build time. Other parts of the page (the skills dashboard) ask for a
// project with a 'sw:show' event. No motion here beyond a CSS outline, and scrolling respects reduced motion.
import { useEffect } from 'react';

export default function WorkExplorerClient() {
  useEffect(() => {
    const box = document.getElementById('sw-all');
    const see = document.querySelector<HTMLAnchorElement>('[data-sw-see]');
    const work = document.getElementById('work');
    if (!box || !see || !work) return;
    const grid = box.querySelector<HTMLElement>('.sw-grid')!;
    const count = box.querySelector<HTMLElement>('.sw-count')!;
    const empty = box.querySelector<HTMLElement>('.sw-empty')!;
    const q = box.querySelector<HTMLInputElement>('#sw-q')!;
    const total = box.dataset.total ?? '';
    const st = { field: '', status: '', q: '', top: false };
    const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

    // The cards arrive the first time the list is opened (components/WorkCards.tsx).
    let cards: HTMLElement[] = [];
    let q8 = new Map<HTMLElement, string>();
    let loading: Promise<void> | null = null;
    const ensureCards = () => {
      if (!loading) {
        loading = import('./WorkCards')
          .then(async (m) => {
            await m.mountCards(grid);
            cards = [...grid.querySelectorAll<HTMLElement>('.sw-card')];
            // search text is the card's own words (name, field, status, line), read once
            q8 = new Map(cards.map((c) => [c, (c.textContent ?? '').toLowerCase()] as const));
          })
          .catch(() => { loading = null; });
      }
      return loading;
    };

    see.setAttribute('role', 'button');
    const apply = () => {
      let n = 0, p = 0;
      for (const c of cards) {
        const planned = c.dataset.planned === '1';
        const ok = st.top ? c.dataset.top === '1'
          : (!st.field || c.dataset.field === st.field) && (!st.status || (c.dataset.status === st.status && !planned)) && (!st.q || (q8.get(c) ?? '').includes(st.q));
        c.hidden = !ok;
        if (ok) { if (planned) p++; else n++; }
      }
      for (const b of box.querySelectorAll<HTMLButtonElement>('.sw-chip[data-kind]')) {
        const v = b.dataset.kind === 'field' ? st.field : st.status;
        b.setAttribute('aria-pressed', String(!st.top && b.dataset.value === v));
      }
      const base = (count.dataset.tpl ?? '').replace('{n}', String(n)).replace('{total}', total);
      count.textContent = base + (p ? (count.dataset.tplPlanned ?? '').replace('{p}', String(p)) : '');
      empty.hidden = n + p > 0;
    };
    const open = (focus: boolean) => {
      void ensureCards();
      box.hidden = false; work.classList.add('sw-open'); see.setAttribute('aria-expanded', 'true');
      if (focus) box.querySelector<HTMLElement>('.sw-chip')?.focus();
    };
    const close = () => {
      box.hidden = true; work.classList.remove('sw-open'); see.setAttribute('aria-expanded', 'false');
      work.scrollIntoView({ block: 'start', behavior: still() ? 'auto' : 'smooth' });
      see.focus({ preventScroll: true });
    };
    const onSee = (e: Event) => {
      e.preventDefault();
      if (!box.hidden) { close(); return; }
      void ensureCards().then(() => { open(true); apply(); });
    };
    const onSeeKey = (e: KeyboardEvent) => { if (e.key === ' ') { e.preventDefault(); onSee(e); } };
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const chip = t.closest<HTMLButtonElement>('.sw-chip[data-kind]');
      if (chip) { st.top = false; if (chip.dataset.kind === 'field') st.field = chip.dataset.value ?? ''; else st.status = chip.dataset.value ?? ''; apply(); return; }
      if (t.closest('[data-sw-top]')) { close(); return; }
      const v = t.closest<HTMLButtonElement>('[data-view]');
      if (v && v.tagName === 'BUTTON') {
        grid.dataset.view = v.dataset.view;
        for (const b of box.querySelectorAll('button[data-view]')) b.setAttribute('aria-pressed', String(b === v));
      }
    };
    const onInput = () => { st.q = q.value.trim().toLowerCase(); st.top = false; apply(); };
    const onShow = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      void ensureCards().then(() => showWhenReady(name));
    };
    const showWhenReady = (name: string) => {
      st.field = ''; st.status = ''; st.q = ''; st.top = false; q.value = '';
      open(false); apply();
      const c = cards.find((x) => x.dataset.name === name);
      if (!c) return;
      for (const x of cards) x.classList.remove('sw-hl');
      c.classList.add('sw-hl');
      c.scrollIntoView({ block: 'center', behavior: still() ? 'auto' : 'smooth' });
      c.focus({ preventScroll: true });
    };
    see.addEventListener('click', onSee);
    see.addEventListener('keydown', onSeeKey);
    box.addEventListener('click', onClick);
    q.addEventListener('input', onInput);
    window.addEventListener('sw:show', onShow);
    apply();
    return () => {
      see.removeEventListener('click', onSee); see.removeEventListener('keydown', onSeeKey);
      box.removeEventListener('click', onClick); q.removeEventListener('input', onInput); window.removeEventListener('sw:show', onShow);
    };
  }, []);
  return null;
}
