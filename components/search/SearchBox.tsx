'use client';
// ⌘K search box (showcase slice 1). Our own code, no dependencies. A visible "Search" button fills a reserved slot already in the page header;
// ⌘K / Ctrl+K also opens it. It is a modal <dialog>
// (focus stays inside, Escape closes, focus goes back to the button) with a combobox input and a
// listbox of results: the site's pages, every project in data/projects.json, and three actions.
// The project list is loaded only when the box first opens, so pages do not carry it.
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CONTACT_EMAIL } from '@/lib/site';

type Kind = 'Page' | 'Project' | 'Action';
type Item = {
  id: string;
  kind: Kind;
  name: string;
  meta: string;
  words: string;
  href?: string;
  run?: () => void;
};

const PAGES: [string, string, string][] = [
  ['Home', '/', 'Start here'],
  ['All projects', '/projects/', '40 projects in one list'],
  ['How I work with AI', '/how-i-work/', 'Method'],
  ['The bigger picture', '/story/', 'Story'],
  ['Perspective', '/work/perspective/', 'Case study'],
  ['Watchtower', '/work/watchtower/', 'Case study'],
  ['Novum', '/work/novum/', 'Case study'],
  ['Mission Control', '/work/mission-control/', 'Case study'],
  ['PenTesting', '/work/pentesting/', 'Case study'],
  ['Surveyor', '/work/surveyor/', 'Project page'],
  ['Quantum lab', '/work/quantum-lab/', 'Case study'],
  ['Commute', '/work/commute/', 'Case study'],
  ['Dog Watchdog', '/work/dog-watchdog/', 'Project page'],
  ['Drone', '/work/drone/', 'Project page'],
  ['Radar', '/work/radar/', 'Project page'],
  ['Gamecast', '/work/gamecast/', 'Project page'],
  ['Health', '/work/health/', 'Project page'],
  ['Swarm', '/work/swarm/', 'Project page'],
  ['Automation', '/work/automation/', 'Project page'],
  ['Anchor', '/work/anchor/', 'Project page'],
  ['Human OS', '/work/human-os/', 'Project page'],
  ['Grid Down', '/work/grid-down/', 'Project page'],
  ['Gym Master Pro', '/work/gym-master-pro/', 'Project page'],
  ['Supply', '/work/supply/', 'Project page'],
  ['Publish Kit', '/work/publish-kit/', 'Project page'],
  ['Iron Brief', '/work/iron-brief/', 'Project page'],
  ['Decompiler Desk', '/work/decompiler-desk/', 'Project page'],
  ['Board Lab', '/work/board-lab/', 'Project page'],
  ['Cell Explorer', '/work/cell-explorer/', 'Project page'],
  ['Prompt Builder', '/prompt-builder/', 'Live tool'],
  ['Control room view', '/control-room/', 'Another way to see the portfolio'],
  ['Board view', '/board/', 'Another way to see the portfolio'],
  ['Zoom view', '/zoom/', 'Another way to see the portfolio'],
  ['One-page summary for print', '/one-page/', 'Print'],
  ['Inicio en español', '/es/', 'Spanish'],
];

type Project = {
  name: string;
  status: string;
  group: string;
  plain: string;
  links: { label: string; href: string }[];
};

function switchTheme() {
  const set = document.documentElement.dataset.theme;
  const now =
    set === 'dark' || set === 'light'
      ? set
      : window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
  const next = now === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* storage blocked: still switch for this page */
  }
  window.dispatchEvent(new Event('themechange'));
}

const ACTIONS: Item[] = [
  {
    id: 'a-resume',
    kind: 'Action',
    name: 'Download résumé (PDF)',
    meta: 'PDF',
    words: 'resume cv download pdf',
    href: '/Jeffrey-Gomez-resume.pdf',
  },
  {
    id: 'a-email',
    kind: 'Action',
    name: 'Email Jeffrey',
    meta: 'Opens your email app',
    words: 'email contact mail message',
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    id: 'a-ask',
    kind: 'Action',
    name: 'Ask a question',
    meta: 'Ask about Jeffrey',
    words: 'ask question chat help recruiter',
    // opens after the search box has closed, so only one dialog is up at a time
    run: () => { window.setTimeout(() => window.dispatchEvent(new Event('open-chat')), 0); },
  },
  {
    id: 'a-theme',
    kind: 'Action',
    name: 'Switch light or dark',
    meta: 'Theme',
    words: 'theme dark light mode colour color',
    run: switchTheme,
  },
];

const PAGE_ITEMS: Item[] = PAGES.map(([name, href, meta], i) => ({
  id: `g-${i}`,
  kind: 'Page',
  name,
  meta,
  words: `${name} ${meta}`.toLowerCase(),
  href,
}));

function projectItems(list: Project[]): Item[] {
  return list.map((p, i) => {
    const own = p.links.find((l) => l.href.startsWith('/'));
    return {
      id: `p-${i}`,
      kind: 'Project',
      name: p.name,
      meta: p.status,
      words: `${p.name} ${p.status} ${p.group} ${p.plain}`.toLowerCase(),
      href: own ? (own.href.endsWith('/') || own.href.includes('.') ? own.href : `${own.href}/`) : '/projects/',
    };
  });
}

function rank(items: Item[], q: string): Item[] {
  const s = q.trim().toLowerCase();
  if (!s) return items;
  const terms = s.split(/\s+/);
  const scored: [number, Item][] = [];
  for (const it of items) {
    const name = it.name.toLowerCase();
    if (!terms.every((t) => name.includes(t) || it.words.includes(t))) continue;
    scored.push([name.startsWith(s) ? 0 : name.includes(s) ? 1 : 2, it]);
  }
  return scored.sort((a, b) => a[0] - b[0]).map((x) => x[1]);
}

export default function SearchBox() {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  // The active option is kept by id, so it stays put when the project list arrives mid-typing.
  const [activeId, setActiveId] = useState<string | null>(null);
  const [projects, setProjects] = useState<Item[]>([]);
  const [mac, setMac] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null); // where focus returns when the box was opened from the Standard menu
  const list = useRef<HTMLUListElement>(null);
  const uid = useId().replace(/:/g, '');

  // Prefer the reserved .sb-slot already in the header HTML so the Search
  // button does not appear after hydration and wrap the bar (that was a 0.24
  // layout shift on /projects at a phone width). Fall back to inserting one.
  useEffect(() => {
    if (location.pathname.startsWith('/one-page')) return; // the print sheet keeps its own header
    const header = document.querySelector('body header');
    if (!header) return;
    let span = header.querySelector('.sb-slot') as HTMLElement | null;
    let created = false;
    if (!span) {
      span = document.createElement('span');
      span.className = 'sb-slot';
      // Join the header's link group when it ends with one; otherwise sit just before the last link.
      const last = header.lastElementChild;
      if (last && (last.tagName === 'NAV' || last.classList.contains('d4624ff5'))) last.appendChild(span);
      else if (last) {
        span.classList.add('sb-push');
        header.insertBefore(span, last);
      } else header.appendChild(span);
      created = true;
    }
    setSlot(span);
    // Inside .theme-root the dark-theme tokens apply; the control room has none and stays as it is.
    setHost((header.closest('.theme-root') as HTMLElement | null) ?? document.body);
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    return () => {
      if (created) span.remove();
    };
  }, []);

  const show = useCallback(() => {
    setQ('');
    setActiveId(null);
    setOpen(true);
    if (!projects.length) {
      import('@/data/projects.json')
        .then((m) => setProjects(projectItems((m.default as { projects: Project[] }).projects)))
        .catch(() => {});
    }
  }, [projects.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) dialog.current?.close();
        else show();
      }
    };
    window.addEventListener('keydown', onKey);
    // Standard r3: the home page's Menu has a Search item; it asks for the box with this event.
    const onAsk = () => { opener.current = document.activeElement as HTMLElement | null; if (!open) show(); };
    window.addEventListener('open-search', onAsk);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('open-search', onAsk); };
  }, [open, show]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      input.current?.focus();
    }
  }, [open, slot]);

  const results = useMemo(() => {
    const all = [...PAGE_ITEMS, ...projects, ...ACTIONS];
    return q.trim() ? rank(all, q) : [...ACTIONS, ...PAGE_ITEMS, ...projects];
  }, [q, projects]);

  const active = Math.max(
    0,
    results.findIndex((r) => r.id === activeId),
  );
  useEffect(() => {
    list.current?.querySelector(`#${uid}-o-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, uid]);

  const choose = (it: Item | undefined) => {
    if (!it) return;
    if (it.run) {
      it.run();
      dialog.current?.close();
      return;
    }
    if (it.href) {
      dialog.current?.close();
      window.location.assign(it.href);
    }
  };

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const n = results.length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (n) setActiveId(results[(active + 1) % n].id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (n) setActiveId(results[(active - 1 + n) % n].id);
    } else if (e.key === 'Home' && e.ctrlKey) {
      e.preventDefault();
      if (n) setActiveId(results[0].id);
    } else if (e.key === 'End' && e.ctrlKey) {
      e.preventDefault();
      if (n) setActiveId(results[n - 1].id);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(results[active]);
    }
  };

  if (!slot || !host) return null;
  const listId = `${uid}-list`;
  const count = results.length;
  // The button joins the header; the dialog sits at the end of the themed page wrapper, away from header styles.
  return (
    <>
      {createPortal(
        <button
          ref={button}
          type="button"
          className="sb-button"
          aria-haspopup="dialog"
          aria-keyshortcuts={mac ? 'Meta+K' : 'Control+K'}
          onClick={show}
        >
          <span>Search</span>
          <kbd aria-hidden="true">{mac ? '⌘K' : 'Ctrl K'}</kbd>
        </button>,
        slot,
      )}
      {createPortal(
        <dialog
          ref={dialog}
          className="sb-dialog"
          aria-label="Search the site"
          onClose={() => {
            setOpen(false);
            const back = opener.current && opener.current.isConnected && opener.current.offsetParent !== null ? opener.current : button.current;
            opener.current = null;
            back?.focus();
          }}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current?.close();
          }}
        >
          {open && (
            <div className="sb-panel">
              <div className="sb-field">
                <input
                  ref={input}
                  type="text"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={count ? `${uid}-o-${active}` : undefined}
                  aria-label="Search projects, pages and actions"
                  placeholder="Search projects, pages and actions"
                  autoComplete="off"
                  spellCheck={false}
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setActiveId(null);
                  }}
                  onKeyDown={onInputKey}
                />
                <button type="button" className="sb-close" onClick={() => dialog.current?.close()}>
                  Close
                </button>
              </div>
              <ul ref={list} id={listId} role="listbox" aria-label="Results" className="sb-list">
                {results.map((it, i) => (
                  <li
                    key={it.id}
                    id={`${uid}-o-${i}`}
                    role="option"
                    aria-selected={i === active}
                    className="sb-option"
                    onMouseMove={() => {
                      if (i !== active) setActiveId(it.id);
                    }}
                    onClick={() => choose(it)}
                  >
                    <span className="sb-kind">{it.kind}</span>
                    <span className="sb-name">{it.name}</span>
                    <span className="sb-meta">{it.meta}</span>
                  </li>
                ))}
              </ul>
              {!count && (
                <p className="sb-empty">Nothing matches “{q.trim()}”. Try a project name, such as Watchtower.</p>
              )}
              <p className="sb-foot" aria-live="polite">
                <span>
                  {count} {count === 1 ? 'result' : 'results'}
                </span>
                <span aria-hidden="true">↑ ↓ to move · Enter to open · Esc to close</span>
              </p>
            </div>
          )}
        </dialog>,
        host,
      )}
    </>
  );
}
