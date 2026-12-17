'use client';
// Skills dashboard behaviour (17 Dec 2026). Desktop with a mouse: hovering a skill previews its popover, a click pins it.
// Keyboard: Enter or Space pins it and moves focus into it; Esc or the close button closes it and returns focus to the
// skill. Touch and narrow screens: the same content as a bottom sheet over a dimmed page. On phones each skill's details
// stay folded until its Details button is tapped; on wider screens Details opens the full proof lines. Motion is CSS only, inside prefers-reduced-motion: no-preference.
import { useEffect } from 'react';

export default function SkillsDashboardClient() {
  useEffect(() => {
    const root = document.getElementById('skills-dashboard');
    const pop = document.getElementById('sd-pop');
    if (!root || !pop) return;
    const bg = root.querySelector<HTMLElement>('.sd-sheet-bg')!;
    const head = pop.querySelector<HTMLElement>('.sd-pop-h')!;
    const sub = pop.querySelector<HTMLElement>('.sd-pop-sub')!;
    const body = pop.querySelector<HTMLElement>('.sd-pop-body')!;
    const closeBtn = pop.querySelector<HTMLButtonElement>('.sd-close')!;
    const showLabel = pop.dataset.showLabel ?? '';
    const narrow = () => matchMedia('(max-width: 699px)').matches;
    const hoverable = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
    let owner: HTMLButtonElement | null = null;
    let pinned = false;
    let timer = 0;

    const syncFold = () => {
      for (const b of root.querySelectorAll<HTMLButtonElement>('.sd-more')) {
        const openNow = b.closest('.sd-skill')!.classList.contains('is-open');
        b.setAttribute('aria-expanded', String(openNow));
      }
    };
    syncFold();

    const fill = (btn: HTMLButtonElement) => {
      const skill = btn.closest('.sd-skill')!;
      head.textContent = btn.textContent;
      const parts = [skill.querySelector('.sd-count')?.textContent, skill.querySelector('.sd-fcount')?.textContent].filter(Boolean);
      sub.textContent = (skill.closest('.sd-group')?.querySelector('.sd-gh')?.firstChild?.textContent ?? '') + ' · ' + parts.join(' ');
      body.replaceChildren();
      for (const list of skill.querySelectorAll('.sd-proof, .sd-planned')) {
        const copy = list.cloneNode(true) as HTMLElement;
        for (const li of copy.querySelectorAll<HTMLElement>('li[data-name]')) {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'sd-show'; b.dataset.name = li.dataset.name; b.textContent = showLabel;
          const span = document.createElement('span'); span.className = 'pf-sr'; span.textContent = ': ' + li.dataset.name; b.append(span);
          li.append(b);
        }
        body.append(copy);
      }
    };
    const place = (btn: HTMLButtonElement) => {
      if (narrow() || !hoverable()) {
        pop.classList.add('sd-sheet'); pop.style.left = ''; pop.style.top = ''; pop.setAttribute('aria-modal', 'true'); bg.hidden = false;
        return;
      }
      pop.classList.remove('sd-sheet'); pop.setAttribute('aria-modal', 'false'); bg.hidden = true;
      // Viewport maths, then made relative to the popover's positioned ancestor.
      const r = btn.getBoundingClientRect();
      const base = (pop.offsetParent ?? document.body).getBoundingClientRect();
      const w = pop.offsetWidth, h = pop.offsetHeight;
      let left = Math.max(12, Math.min(r.left, innerWidth - w - 12));
      let top = r.bottom + 8;
      if (r.bottom + h + 8 > innerHeight && r.top - h - 8 > 0) top = r.top - h - 8;
      pop.style.left = left - base.left + 'px'; pop.style.top = top - base.top + 'px';
    };
    const open = (btn: HTMLButtonElement, pin: boolean) => {
      window.clearTimeout(timer);
      if (owner && owner !== btn) owner.setAttribute('aria-expanded', 'false');
      if (owner !== btn) fill(btn);
      owner = btn; pinned = pin;
      pop.hidden = false; btn.setAttribute('aria-expanded', 'true');
      pop.classList.toggle('is-pinned', pin);
      place(btn);
      if (pin) closeBtn.focus({ preventScroll: true });
    };
    const close = (refocus: boolean) => {
      if (!owner) return;
      const was = owner;
      owner.setAttribute('aria-expanded', 'false');
      pop.hidden = true; bg.hidden = true; owner = null; pinned = false;
      if (refocus) was.focus({ preventScroll: true });
    };

    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const name = t.closest<HTMLButtonElement>('.sd-name');
      if (name) { if (owner === name && pinned) close(true); else open(name, true); return; }
      const more = t.closest<HTMLButtonElement>('.sd-more');
      if (more) { const s = more.closest('.sd-skill')!; s.classList.toggle('is-open'); syncFold(); return; }
    };
    const onPopClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('.sd-close')) { close(true); return; }
      const show = t.closest<HTMLButtonElement>('.sd-show');
      if (show) { close(false); window.dispatchEvent(new CustomEvent('sw:show', { detail: show.dataset.name })); }
    };
    const onDocDown = (e: PointerEvent) => {
      if (!owner) return;
      const t = e.target as Node;
      if (pop.contains(t) || owner.contains(t)) return;
      close(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && owner) { e.preventDefault(); close(true); } };
    const onOver = (e: PointerEvent) => {
      if (!hoverable() || narrow() || e.pointerType !== 'mouse') return; // narrow windows use the sheet, which only opens on click
      const t = e.target as HTMLElement;
      const name = t.closest<HTMLButtonElement>('.sd-name');
      if (name && !pinned) { open(name, false); return; }
      if (!owner || pinned) return;
      if (t === owner || owner.contains(t) || pop.contains(t)) { window.clearTimeout(timer); return; }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { if (!pinned) close(false); }, 250);
    };
    const onFocusOut = (e: FocusEvent) => {
      const to = e.relatedTarget as Node | null;
      if (owner && pinned && to && !pop.contains(to) && to !== owner && !narrow()) close(false);
    };
    const onResize = () => { syncFold(); if (owner) place(owner); };

    root.addEventListener('click', onClick);
    pop.addEventListener('click', onPopClick);
    pop.addEventListener('focusout', onFocusOut);
    bg.addEventListener('click', () => close(true));
    document.addEventListener('pointerdown', onDocDown);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerover', onOver);
    window.addEventListener('resize', onResize);
    return () => {
      root.removeEventListener('click', onClick); pop.removeEventListener('click', onPopClick); pop.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('pointerdown', onDocDown); document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerover', onOver); window.removeEventListener('resize', onResize);
    };
  }, []);
  return null;
}
