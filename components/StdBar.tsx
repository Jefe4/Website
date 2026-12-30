'use client';
// Standard's menu bar on the home page (r3, 13 Dec 2026). One thin row over the hero: my name, four links and "Menu".
// See-through at the top of the page, solid navy once the page has scrolled. "Menu" opens a panel with everything else:
// Ask, Español, light or dark, Standard or Liquid, Search and the five "view this site as" links. On phones the bar is
// the name and "Menu" only, and the four links move into the panel. Hidden in Liquid, which keeps its own header.
// Accessibility: a disclosure button (aria-expanded, aria-controls). Opening moves focus to the first item; Escape, a
// click outside or a chosen link closes it and focus goes back to the button. My own code, no packages.
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import { VIEWS } from '@/components/ViewSwitcher';

const LINKS = [
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['About', '#who'],
] as const;

export default function StdBar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [liquid, setLiquid] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = 'std-menu-' + useId().replace(/[^a-zA-Z0-9]/g, '');

  const close = useCallback((focus: boolean) => {
    setOpen(false);
    if (focus) btn.current?.focus();
  }, []);

  // solid once scrolled
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // which design is on (for the pressed state of the two design buttons)
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setLiquid(root.dataset.design === 'liquid');
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ['data-design'] });
    return () => mo.disconnect();
  }, []);

  // open: focus the first item; Escape and clicks outside close it
  useEffect(() => {
    if (!open) return;
    // the first item that is shown (the phone-only links are hidden on wider screens)
    Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href], button') ?? []).find((el) => el.offsetParent !== null)?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); close(true); } };
    const onDown = (e: PointerEvent) => { if (bar.current && !bar.current.contains(e.target as Node)) close(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [open, close]);

  // focus leaving the bar (Tab past the last item) closes the panel
  const onBlur = (e: React.FocusEvent) => {
    if (open && bar.current && e.relatedTarget && !bar.current.contains(e.relatedTarget as Node)) setOpen(false);
  };
  // a link in the panel was chosen
  const onPanelClick = (e: React.MouseEvent) => { if ((e.target as HTMLElement).closest('a[href]')) setOpen(false); };

  const pickDesign = (choice: 'classic' | 'liquid') => {
    const target = document.querySelector<HTMLButtonElement>('.ds button[data-design-choice="' + choice + '"]');
    target?.click(); // the design switch's own script does the work (and loads Liquid's stylesheet)
    if (choice === 'liquid' && target) {
      // this bar is hidden in Liquid, so focus goes to the switch once it is shown (a few frames at most)
      setOpen(false);
      let tries = 0;
      const move = () => { target.focus(); if (document.activeElement !== target && ++tries < 120) requestAnimationFrame(move); };
      requestAnimationFrame(move);
    }
  };
  const search = () => { close(true); window.dispatchEvent(new Event('open-search')); };
  const ask = () => { close(true); window.setTimeout(() => window.dispatchEvent(new Event('open-chat')), 0); };

  return (
    <header ref={bar} id="std-bar" className="std-bar" data-solid={solid || open ? '' : undefined} onBlur={onBlur}>
      <a className="std-name" href="#top">{'Jeffrey Gomez'}</a>
      <nav className="std-links" aria-label="Main">
        {LINKS.map(([label, href]) => <a key={href} className="std-link" href={href}>{label}</a>)}
        <a className="std-link" href="/Jeffrey-Gomez-resume.pdf">{'Résumé'}</a>
        <a className="std-link std-cta" href="#contact">{'Get in touch'}</a>
      </nav>
      <button ref={btn} type="button" className="std-menu-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {'Menu'}
      </button>
      <div ref={panel} className="std-panel" id={id} hidden={!open} onClick={onPanelClick}>
        <nav aria-label="Menu">
          <ul className="std-list std-phone-only">
            {LINKS.map(([label, href]) => <li key={href}><a className="std-item" href={href}>{label}</a></li>)}
            <li><a className="std-item" href="#contact">{'Get in touch'}</a></li>
          </ul>
          <ul className="std-list">
            <li><button type="button" className="std-item" onClick={ask}>{'Ask'}</button></li>
            <li><a className="std-item" href="/Jeffrey-Gomez-resume.pdf">{'Résumé'}</a></li>
            <li><a className="std-item" href="/es/" lang="es">{'Español'}</a></li>
            <li><button type="button" className="std-item" onClick={search}>{'Search'}</button></li>
            <li><ThemeToggle className="std-item" /></li>
          </ul>
          <div className="std-group" role="group" aria-label="Site design">
            <p className="std-label" aria-hidden="true">{'Design'}</p>
            <div className="std-seg">
              <button type="button" aria-pressed={!liquid} onClick={() => pickDesign('classic')}>{'Standard'}</button>
              <button type="button" aria-pressed={liquid} onClick={() => pickDesign('liquid')}>{'Liquid'}</button>
            </div>
          </div>
          <p className="std-label" id={id + '-views'}>{'View this site as'}</p>
          <ul className="std-list" aria-labelledby={id + '-views'}>
            {VIEWS.map((v) => (
              <li key={v.key}><a className="std-item" href={v.href} aria-current={v.key === 'editorial' ? 'page' : undefined}>{v.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
