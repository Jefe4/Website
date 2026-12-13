// "View this site as" switcher, shared by the five view pages.
// Light variant matches Main/Board/Zoom/Projects; "room" matches the Control room header.

export const VIEWS = [
  { key: 'control-room', label: 'Control room', href: '/control-room/' },
  { key: 'editorial', label: 'Editorial', href: '/' },
  { key: 'board', label: 'Board', href: '/board/' },
  { key: 'zoom', label: 'Zoom', href: '/zoom/' },
  { key: 'projects', label: 'All projects', href: '/projects/' },
] as const;

export type ViewKey = (typeof VIEWS)[number]['key'];

export default function ViewSwitcher({ current, variant = 'light' }: { current: ViewKey; variant?: 'light' | 'room' }) {
  if (variant === 'room') {
    return (
      <nav aria-label="Views" className="vs-room">
        <span className="vs-room-label">{'VIEW'}</span>
        {VIEWS.map((view) => (
          <a key={view.key} href={view.href} className={view.key === current ? 'vs-room-link is-on' : 'vs-room-link'} aria-current={view.key === current ? 'page' : undefined}>
            {view.label}
          </a>
        ))}
      </nav>
    );
  }
  return (
    <div className="vs">
      <span className="vs-label">{'View this site as'}</span>
      {VIEWS.map((view) => (
        <a key={view.key} href={view.href} className={view.key === current ? 'vs-link is-on' : 'vs-link'} aria-current={view.key === current ? 'page' : undefined}>
          {view.label}
        </a>
      ))}
    </div>
  );
}
