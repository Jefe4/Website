// Immersive home (proposal, 10 Dec 2026). Server component: plain HTML plus two tiny inline scripts.
// Real screens: every capture and every cut plane is Jeffrey's original pixels. Nano Banana 3 supplied only the cut-out
// SHAPES (alpha masks) and, as proposals, hotspot boxes and wording; planes reassemble onto the capture with 0 px difference.
// Generated decorative art (gen-*.webp, see data/image-provenance.json) is now only the light-theme backdrop: OUTSIDE every
// capture's frame, marked decorative (empty alt, aria-hidden), never evidence. The bench uses real captures (10 Dec).
// Styles: app/immersive.css (imported from app/globals.css so the home page needs no extra render-blocking request).

type Plane = { file: string; pct: [number, number, number, number]; cls: string };
type Spot = { x: number; y: number; label: string; text: string; left?: boolean };
// origin: the point (percent of the capture) the capture, the globe and the UI layer all scale about. It is the sphere centre, so the
// globe is always concentric with the capture's own globe and the UI layer stays exactly on top of its copy in the capture.
type Scene = { base: string; widths: number[]; w: number; h: number; alt: string; planes: Plane[]; origin?: [number, number] };
const originOf = (o: [number, number], pct: [number, number, number, number]) => ((o[0] - pct[0]) / pct[2] * 100).toFixed(3) + '% ' + ((o[1] - pct[1]) / pct[3] * 100).toFixed(3) + '%';

const set = (base: string, widths: number[], dir = '/assets/', tag = '') =>
  widths.map((w) => dir + base + (tag ? '-' + tag : '') + '-' + w + '.webp ' + w + 'w').join(', ');

function Layers({ s, sizes, priority, spots }: { s: Scene; sizes: string; priority?: boolean; spots?: Record<string, Spot[]> }) {
  const big = s.widths[s.widths.length - 1];
  return (
    <div className="ih-stage" style={{ aspectRatio: s.w + ' / ' + s.h }}>
      <img className="ih-l ih-bg" src={'/assets/' + s.base + '-' + big + '.webp'} srcSet={set(s.base, s.widths)} sizes={sizes}
        width={s.w} height={s.h} alt={s.alt} decoding="async" style={s.origin ? { transformOrigin: s.origin[0] + '% ' + s.origin[1] + '%' } : undefined} {...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })} />
      {s.planes.map((p) => {
        const tag = p.file;
        return (
          <div key={tag} className={'ih-l ih-plane ' + p.cls} style={{ left: p.pct[0] + '%', top: p.pct[1] + '%', width: p.pct[2] + '%', height: p.pct[3] + '%', ...(s.origin && /ih-(front|globe)/.test(p.cls) ? { transformOrigin: originOf(s.origin, p.pct) } : {}) }}>
            {/* Planes load after the page has painted (hero) or as a room comes near (rooms): until then the capture
                underneath already shows the very same pixels, so nothing is missing, only the depth. */}
            <img data-src={'/assets/immersive/' + s.base + '-' + tag + '-' + big + '.webp'} data-srcset={set(s.base, s.widths, '/assets/immersive/', tag)} sizes={sizes}
              alt="" aria-hidden="true" decoding="async" />
            {spots?.[tag]?.map((h) => (
              <details key={h.label} className={'ih-spot' + (h.left ? ' is-left' : '')} style={{ left: h.x + '%', top: h.y + '%' }}>
                <summary><span className="ih-spot-dot" aria-hidden="true" /><span className="ih-spot-label">{h.label}</span></summary>
                <p className="ih-spot-text">{h.text}</p>
              </details>
            ))}
          </div>
        );
      })}
    </div>
  );
}

const PERSPECTIVE: Scene = {
  base: 'perspective', widths: [640, 1024, 1600], w: 1600, h: 1000, origin: [49.965, 63.234],
  alt: 'Perspective showing a globe with story clusters over North America and Europe',
  planes: [
    { file: 'globe', pct: [31.25, 32.5, 37.5, 60], cls: 'ih-subject ih-globe' },
    { file: 'ui', pct: [0, 0, 100, 24.6], cls: 'ih-front' },
  ],
};
const HERO_SPOTS: Record<string, Spot[]> = {
  globe: [
    { x: 65.47, y: 15.28, label: 'Crisis · Europe', text: 'A crisis cluster: 50 stories grouped over Europe when this was captured.' },
    { x: 10.37, y: 37.99, label: 'West Coast · 10 stories', text: 'Stories are grouped by place. This cluster holds the 10 West Coast stories.' },
    { x: 38.88, y: 47.18, label: 'DMV · 10 stories', text: 'My watchlist region, DC, Maryland and Virginia, gets its own cluster.' },
  ],
  ui: [{ x: 9, y: 72.8, label: 'Watchlist and filters', text: 'Pick a time window, the places to watch and topics such as World, Economy or Science.' }],
};

const ROOMS: { id: string; name: string; kicker: string; line: string; href: string; s: Scene; spots?: Record<string, Spot[]>; scan?: boolean }[] = [
  {
    id: 'room-watchtower', name: 'Watchtower', kicker: '02 · Live on the web', href: '/work/watchtower/', scan: true,
    line: 'Is something I depend on down or exposed? Outages, provider incidents and undersea cables on one globe. This capture uses offline sample data.',
    s: { base: 'wt-globe', widths: [640, 1024, 1440], w: 1440, h: 900, origin: [38.507, 53.824], alt: 'Globe showing internet outages and incidents as coloured bubbles, with a list of layers',
      planes: [{ file: 'globe', pct: [12.5, 10, 53.125, 85], cls: 'ih-subject ih-globe' }, { file: 'panel', pct: [0, 0, 100, 100], cls: 'ih-front' }] },
    spots: { panel: [
      { x: 86.5, y: 16.8, label: 'Internet outages', left: true, text: 'Country-level connectivity drops from IODA and Georgia Tech, as a layer you can switch on or off.' },
      { x: 86.5, y: 30.7, label: 'Undersea cables', left: true, text: 'Submarine cable routes from the TeleGeography map, drawn as their own layer.' },
      { x: 86, y: 57.1, label: 'Affects you', left: true, text: 'Incidents narrowed down to the services and places set up as mine.' },
      { x: 68.5, y: 2.6, label: '1 service affected', left: true, text: 'The header counts how many of my services are affected right now.' },
    ] },
  },
  {
    id: 'room-mission-control', name: 'Mission Control', kicker: '05 · Working build', href: '/work/mission-control/',
    line: 'A pixel-art office where each of my software helpers sits at a desk and shows what it is really doing right now.',
    s: { base: 'mission-control-cropped', widths: [640, 1024, 1440], w: 1440, h: 860, origin: [50, 50], alt: 'Mission Control showing the agent fleet as an isometric pixel-art office',
      // Live fix 3 (10 Dec): the office no longer lifts off as its own plane. A shifted or scaled copy of an irregular cut-out
      // over its own pixels shows a doubled edge, so only the UI layer stays, moving exactly with the capture (spots live on it).
      planes: [{ file: 'ui', pct: [0.694, 1.163, 98.611, 98.837], cls: 'ih-front' }] },
    spots: { ui: [
      { x: 29.5, y: 8, label: 'Status chips', text: 'Coloured chips count the helpers by status, such as working or waiting on me.' },
      { x: 62.5, y: 8.5, label: 'Day, dusk, night, rain', text: 'Buttons switch the office between times of day and weather, or to a flat 2D view.', left: true },
      { x: 79, y: 19, label: 'Activity', text: 'A running feed of what the helpers posted, with filters for messages and status.', left: true },
    ] },
  },
  {
    id: 'room-novum', name: 'Novum', kicker: '04 · Working build', href: '/work/novum/',
    line: 'A desk on my Mac for models that run on my own computer: a small model plans, a larger one works, and every step can be rewound.',
    s: { base: 'novum', widths: [640, 1024, 1400], w: 1400, h: 900, alt: 'Novum build screen with a task card, progress notes and a terminal panel',
      // Live fix 3 (10 Dec): a plain still. Its lifted text panel sat on a copy of itself and every line showed twice.
      planes: [] },
  },
];

// The look (?home=a|b|c, default b) is set by the <head> script in components/RootShell.tsx, before first paint.
// Pointer depth: moves the cut planes a few pixels with the pointer (hover devices, motion allowed). Nothing else.
const LOADER = "(function(){function go(i){if(i.dataset.srcset){i.srcset=i.dataset.srcset;i.src=i.dataset.src;i.removeAttribute('data-srcset');}}function hero(){document.querySelectorAll('.ih-win-hero .ih-plane > img').forEach(go);}if(document.readyState==='complete')setTimeout(hero,400);else addEventListener('load',function(){setTimeout(hero,400);});var rooms=document.querySelectorAll('.ih-room');if(!('IntersectionObserver' in window)){rooms.forEach(function(r){r.querySelectorAll('.ih-plane > img').forEach(go);});return;}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.querySelectorAll('.ih-plane > img').forEach(go);io.unobserve(e.target);}});},{rootMargin:'400px 0px'});rooms.forEach(function(r){io.observe(r);});})();";
const POINTER = "(function(){var q=matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');if(!q.matches)return;var f=0;document.addEventListener('pointermove',function(e){var t=e.target,w=t&&t.closest&&t.closest('.ih-win');if(!w)return;var x=e.clientX,y=e.clientY;cancelAnimationFrame(f);f=requestAnimationFrame(function(){var r=w.getBoundingClientRect();w.style.setProperty('--px',((x-r.left)/r.width-0.5).toFixed(3));w.style.setProperty('--py',((y-r.top)/r.height-0.5).toFixed(3));w.style.setProperty('--sx',Math.round(x-r.left)+'px');w.style.setProperty('--sy',Math.round(y-r.top)+'px');w.classList.add('is-pointer');});},{passive:true});})();";

export function ImmersiveHero() {
  return (
    <section className="ih-hero" aria-labelledby="ih-title">
      <img className="ih-backdrop ih-backdrop-a" src="/assets/immersive/gen-cream-1600.webp" srcSet="/assets/immersive/gen-cream-800.webp 800w, /assets/immersive/gen-cream-1600.webp 1600w" sizes="100vw" alt="" aria-hidden="true" decoding="async" loading="lazy" />
      <img className="ih-backdrop ih-backdrop-c" src="/assets/immersive/gen-block-1600.webp" srcSet="/assets/immersive/gen-block-800.webp 800w, /assets/immersive/gen-block-1600.webp 1600w" sizes="100vw" alt="" aria-hidden="true" decoding="async" loading="lazy" />
      <p className="ih-eyebrow">{'Interactive software, security tools and hardware · Arlington, Virginia'}</p>
      {/* Live fix 1 (10 Dec): the headline is no longer drawn between the capture and the globe, where the globe covered
          "can". It sits in front of the whole window on wide screens and above it on phones. */}
      <div className="ih-scene">
        <h1 id="ih-title" className="ih-title">{'Software you can '}<em>{'step inside.'}</em></h1>
        <div className="ih-win ih-win-hero">
          <div className="ih-chrome" aria-hidden="true"><i /><i /><i /><span>{'Perspective — Globe'}</span></div>
          <div className="ih-view">
            <Layers s={PERSPECTIVE} sizes="(max-width: 820px) 100vw, 1100px" priority spots={HERO_SPOTS} />
          </div>
        </div>
        {/* Live fix 6 (11 Dec): on phones the three dots on the small globe are hidden, and the same three labels are listed here
            instead (hidden on wider screens, where the dots stay). Same wording as the hotspots. */}
        <ul className="ih-spot-list" aria-label="What the three markers on the globe show">
          {HERO_SPOTS.globe.map((h) => (
            <li key={h.label}><strong>{h.label}</strong>{' — ' + h.text}</li>
          ))}
        </ul>
      </div>
      <div className="ih-under">
        <div className="ih-under-copy">
          <p className="ih-intro">{'A live news globe, an outage and security watchtower, a pixel-art office where my software helpers work, and firmware for real hardware. Every screen on this page is a real capture of something I built, with a demo and an honest account of what is finished.'}</p>
          <p className="ih-roles">{'Open to roles in embedded and hardware, AI and software engineering, security and infrastructure · Arlington, Virginia · Open to onsite, hybrid and remote · can start within a few weeks'}</p>
        </div>
        <div className="ih-under-side">
          <div className="ih-ctas">
            <a className="ih-cta" href="#inside">{'Step inside the work ↓'}</a>
            <a className="ih-cta-2" href="/Jeffrey-Gomez-resume.pdf">{'Download résumé'}</a>
          </div>
          <p className="ih-cap"><span className="ih-tag">{'You are inside'}</span>{' Perspective · world news on a 3D globe, live on the web · '}<a href="/work/perspective/">{'Case study →'}</a></p>
          <p className="ih-note"><span className="ih-tap">{'Tap a glowing dot to see what it does. '}</span>{'The layers are cut from my own capture.'}</p>
        </div>
      </div>
    </section>
  );
}

export function ImmersiveRooms() {
  return (
    <section id="inside" className="ih-rooms" aria-labelledby="ih-rooms-title">
      <div className="ih-rooms-head">
        <p className="ih-eyebrow">{'Inside the work'}</p>
        <h2 id="ih-rooms-title" className="ih-h2">{'Three rooms, three real screens.'}</h2>
        <p className="ih-rooms-sub">{'Scroll and the Watchtower globe lifts off its screen. Point at it and its scan follows you.'}</p>
      </div>
      {ROOMS.map((r) => (
        <figure key={r.id} id={r.id} className={'ih-room' + (r.scan ? ' has-scan' : '')}>
          <div className="ih-win">
            <div className="ih-chrome" aria-hidden="true"><i /><i /><i /><span>{r.name}</span></div>
            <div className="ih-view">
              <Layers s={r.s} sizes="(max-width: 820px) 100vw, 1000px" spots={r.spots} />
              {r.scan ? <span className="ih-scan" aria-hidden="true" /> : null}
            </div>
          </div>
          <figcaption className="ih-room-cap">
            <span className="ih-tag">{r.kicker}</span>
            <strong className="ih-room-name">{r.name}</strong>
            <span className="ih-room-line">{r.line}</span>
            <a className="ih-room-link" href={r.href}>{'Open the ' + r.name + ' case study →'}</a>
          </figcaption>
        </figure>
      ))}
      <div className="ih-bench" aria-labelledby="ih-bench-title">
        {/* Live fix 12 (10 Dec): real captures of the two projects linked here, in place of the generated drone and board. */}
        <div className="ih-bench-shots">
          <img className="ih-obj" src="/assets/board-lab-640.webp" srcSet="/assets/board-lab-640.webp 640w, /assets/board-lab-1024.webp 1024w" sizes="(max-width: 820px) 100vw, 340px" width={1024} height={640}
            alt="Board Lab: the Arduino Uno shown in 3D on the workbench, with a row of boards to pick from and a pin inspector on the right" loading="lazy" decoding="async" />
          <img className="ih-obj" src="/assets/drone-viewer-640.webp" srcSet="/assets/drone-viewer-640.webp 640w, /assets/drone-viewer-1024.webp 1024w" sizes="(max-width: 820px) 100vw, 340px" width={1024} height={640}
            alt="Simulation: the drone replay viewer comparing a failed hover policy with a trained one, with a 3D flight view and the neural network's activity for each" loading="lazy" decoding="async" />
        </div>
        <div className="ih-bench-copy">
          <p className="ih-eyebrow">{'Off the screen'}</p>
          <h2 id="ih-bench-title" className="ih-h2">{'From the server rack to the bench.'}</h2>
          <p className="ih-rooms-sub">{'By day I keep datacenter hardware running. On the side: firmware and a safety state machine for a treat dispenser, and a drone flown in simulation.'}</p>
          <p className="ih-links"><a href="/work/board-lab/">{'Board Lab →'}</a> <a href="/work/dog-watchdog/">{'Dog Watchdog →'}</a> <a href="/work/drone/">{'Drone →'}</a></p>
          <p className="ih-note">{'Real captures: Board Lab, my offline hardware workbench, and the drone project’s flight replay viewer.'}</p>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: LOADER + POINTER }} />
    </section>
  );
}

