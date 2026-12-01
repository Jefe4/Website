import MainPageInteractive from './MainPageInteractive';
import ThemeToggle from '@/components/ThemeToggle';
import ViewSwitcher from '@/components/ViewSwitcher';
import { ContactForm, MailtoButton } from '@/components/Contact';

// Generated from design/Main.dc.html by the box-side converter. Copy is verbatim from the design.
export default function MainPage() {
  return (
    <div className="da4e2742 theme-root">
      <a className="skip-link" href="#top">
        {'Skip to content'}
      </a>{' '}
      <header className="ddf8e3cd">
        {' '}
        <a className="db676de7" href="#top">
          {'Jeffrey Gomez'}
        </a>{' '}
        <nav className="d4624ff5" aria-label="Main">
          {' '}
          <a className="d7db103e" href="#work">
            {'Work'}
          </a>{' '}
          <a className="d7db103e" href="#demo">
            {'Live demo'}
          </a>{' '}
          <a className="d7db103e" href="#experience">
            {'Experience'}
          </a>{' '}
          <a className="d7db103e" href="#about">
            {'About'}
          </a>{' '}
          <a className="d7db103e" href="/es/" lang="es">
            {'Español'}
          </a>
          <ThemeToggle className="d5b871b4" />
          <a className="dabc4c9b" href="#contact">
            {'Get in touch'}
          </a>{' '}
        </nav>{' '}
      </header>{' '}
      <ViewSwitcher current="editorial" />{' '}
      <main id="top">
        {' '}
        <section className="de63908b">
          {' '}
          <div className="d9fa42da">
            {' '}
            <p className="d5bbe148">{'Building AI systems · Arlington, Virginia'}</p>{' '}
            <h1 className="dbf9d330">
              {'I build AI systems you can '}
              <em className="d7adc4f6">{'check.'}</em>
            </h1>{' '}
            <p className="da325beb">
              {
                'A live world-news globe, security tooling, a local-model coding harness and the agent fleet behind them. Each project here comes with a short demo, the test results and an honest account of what is finished.'
              }
            </p>{' '}
            <p className="dc5c578a">
              {
                'Open to roles in AI and software engineering, infrastructure and hardware · Arlington, Virginia · [REMOTE: YES / NO] · from [START DATE]'
              }
            </p>{' '}
            <div className="d15895b3">
              {' '}
              <a className="d2448b20" href="#work">
                {'See the work →'}
              </a>{' '}
            </div>{' '}
          </div>{' '}
          <div className="d09ac255" aria-hidden="true">
            {' '}
            <div className="d27b235e"></div> <div className="d586f422"></div>{' '}
            <div className="d0cc9068">
              {' '}
              <div className="dbb502b0">
                <img
                  src="/assets/perspective-1600.webp"
                  srcSet="/assets/perspective-640.webp 640w, /assets/perspective-1024.webp 1024w, /assets/perspective-1600.webp 1600w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1600}
                  height={1000}
                  decoding="async"
                  fetchPriority="high"
                  className="dc9943b5"
                  alt="Perspective showing a globe with story clusters over North America and Europe"
                />
              </div>{' '}
              <div className="da75aaea">{'Perspective'}</div>{' '}
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d37e7acc" aria-label="The one-minute version">
          {' '}
          <div className="d7ffaf21">
            {' '}
            <div className="d4cac97b">
              <p className="d2240b9e">{'In a hurry?'}</p>
              <h2 className="d8ee136a">{'The one-minute version.'}</h2>
            </div>{' '}
            <div className="d905a013">
              <p className="dc147a45">{'Who'}</p>
              <p className="d3f1bf2f">
                {
                  'Datacenter technician on assignment at Google, studying computer science, building AI software on the side.'
                }
              </p>
              <div className="decfe91a">
                <a className="d6787293" href="#experience">
                  {'Experience →'}
                </a>
              </div>
            </div>{' '}
            <div className="d905a013">
              <p className="dc147a45">{'Two things you can open now'}</p>
              <p className="d3f1bf2f">{'A world-news globe and an outage and security dashboard, both live.'}</p>
              <div className="decfe91a">
                <a className="d6787293" href="https://perspective-web-azure.vercel.app">
                  {'Perspective →'}
                </a>
                <a className="d6787293" href="https://watchtower-web-rust.vercel.app">
                  {'Watchtower →'}
                </a>
              </div>
            </div>{' '}
            <div className="d905a013">
              <p className="dc147a45">{'How the work gets done'}</p>
              <p className="d3f1bf2f">{'AI helpers build, a separate reviewer checks, and I approve what ships.'}</p>
              <a className="d6787293" href="/how-i-work/">
                {'How I work with AI →'}
              </a>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d37e7acc" aria-label="What I am working on now">
          {' '}
          <div className="d1f4cd19">
            {' '}
            <div className="d4cac97b">
              <p className="d2240b9e">{'Now · updated 30 November 2026'}</p>
              <h2 className="d8ee136a">{'What I am working on.'}</h2>
              <a className="d6787293" href="/story/">
                {'The bigger picture →'}
              </a>
            </div>{' '}
            <div className="d905a013">
              <p className="dc147a45">{'This portfolio, as a real site'}</p>
              <p className="d3f1bf2f">
                {'Being built from this design as a static website, ready for its own domain.'}
              </p>
            </div>{' '}
            <div className="d905a013">
              <p className="dc147a45">{'Perspective on the web'}</p>
              <p className="d3f1bf2f">{'The browser version now pulls news for any country or topic on request.'}</p>
            </div>{' '}
            <div className="d905a013">
              <p className="dc147a45">{'6StarsWanted'}</p>
              <p className="d3f1bf2f">{'A new fan site, live on its own domain and updated most days.'}</p>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <nav className="d7da265b" aria-label="Projects">
          {' '}
          <div className="d94b11fb">
            {' '}
            <a className="d59433b8" href="#p1">
              <span className="dce25a5e">{'01'}</span>
              {' Perspective'}
            </a>{' '}
            <a className="d59433b8" href="#p2">
              <span className="dce25a5e">{'02'}</span>
              {' Watchtower'}
            </a>{' '}
            <a className="d59433b8" href="#p3">
              <span className="dce25a5e">{'03'}</span>
              {' Novum'}
            </a>{' '}
            <a className="d59433b8" href="#p4">
              <span className="dce25a5e">{'04'}</span>
              {' Mission Control'}
            </a>{' '}
            <a className="d59433b8" href="#p5">
              <span className="dce25a5e">{'05'}</span>
              {' PenTesting'}
            </a>{' '}
            <a className="d59433b8" href="#p6">
              <span className="dce25a5e">{'06'}</span>
              {' Quantum lab'}
            </a>{' '}
            <a className="d59433b8" href="#p7">
              <span className="dce25a5e">{'07'}</span>
              {' Prompt Builder'}
            </a>{' '}
            <a className="d59433b8" href="#more">
              <span className="dce25a5e">{'08–12'}</span>
              {' More projects'}
            </a>{' '}
          </div>{' '}
        </nav>{' '}
        <section className="d14255db" id="work">
          {' '}
          <div className="dddd02f5">
            {' '}
            <h2 className="dd0f0a46">{'Selected work'}</h2>{' '}
            <p className="dee00c02">{'Seven projects, starting with the most complete.'}</p>{' '}
          </div>{' '}
          <article className="dd2838ca" id="p1">
            {' '}
            <div className="d40eaa52">
              <img
                src="/assets/perspective-1600.webp"
                srcSet="/assets/perspective-640.webp 640w, /assets/perspective-1024.webp 1024w, /assets/perspective-1600.webp 1600w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1600}
                height={1000}
                decoding="async"
                loading="lazy"
                className="dc9943b5"
                alt="Perspective showing a globe with story clusters over North America and Europe"
              />
            </div>{' '}
            <div className="dac8eb2a">
              {' '}
              <p className="d2240b9e">
                {'01 · Data visualization '}
                <span className="d291b3e9">{'· Live on the web'}</span>
              </p>{' '}
              <h3 className="d0238d41">{'Perspective'}</h3>{' '}
              <p className="d3f1bf2f">
                {
                  'World news on an interactive 3D globe, with regional maps and real data sources. It is the most complete project here.'
                }
              </p>{' '}
              <p className="db20dc21">{'Electron · Live on the web, no sign-up'}</p>{' '}
              <p className="dd5526a4">
                <strong className="d21a1be8">{'How it was built:'}</strong>
                {
                  ' AI agents wrote most of the code under my direction. My part: the idea and the screens, which news sources to trust, and the rule that it needs no account and tracks nothing.'
                }
              </p>{' '}
              <div className="d2f45885">
                <a className="d535d683" href="/work/perspective/">
                  {'Case study →'}
                </a>
                <a className="d535d683" href="https://perspective-web-azure.vercel.app">
                  {'Open the live app →'}
                </a>
                <a className="d535d683" href="https://perspective-mac.vercel.app">
                  {'Mac app page →'}
                </a>
                <span data-placeholder="true" className="d535d683">
                  {'[CODE LINK]'}
                </span>
              </div>{' '}
            </div>{' '}
          </article>{' '}
          <div className="d8ec315d">
            {' '}
            <article className="dc8222b6" id="p2">
              {' '}
              <div className="de0f1b89">
                <img
                  src="/assets/watchtower-status-1280.webp"
                  srcSet="/assets/watchtower-status-640.webp 640w, /assets/watchtower-status-1024.webp 1024w, /assets/watchtower-status-1280.webp 1280w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1280}
                  height={832}
                  decoding="async"
                  loading="lazy"
                  className="dc9943b5"
                  alt="Watchtower status board showing which services are up and which have an outage"
                />
              </div>{' '}
              <p className="d2240b9e">
                {'02 · Security monitoring '}
                <span className="d291b3e9">{'· Live on the web'}</span>
              </p>{' '}
              <h3 className="d2ec1f58">{'Watchtower'}</h3>{' '}
              <p className="d3f1bf2f">
                {
                  'A dashboard that tracks outages and newly published vulnerabilities, and shows which ones affect the software on my own machine.'
                }
              </p>{' '}
              <p className="db20dc21">{'Electron · 36 data sources · live on the web, no account'}</p>{' '}
              <p className="dd5526a4">
                <strong className="d21a1be8">{'How it was built:'}</strong>
                {
                  ' AI agents wrote most of the code under my direction. My part: the two questions it answers, which sources count as official, and the rule that every item shows where it came from.'
                }
              </p>{' '}
              <div className="d2f45885">
                <a className="d535d683" href="/work/watchtower/">
                  {'Case study →'}
                </a>
                <a className="d535d683" href="https://watchtower-web-rust.vercel.app">
                  {'Open the live site →'}
                </a>
                <span data-placeholder="true" className="d535d683">
                  {'[CODE LINK]'}
                </span>
              </div>{' '}
            </article>{' '}
            <article className="dc8222b6" id="p3">
              {' '}
              <div className="de0f1b89">
                <img
                  src="/assets/novum-1400.webp"
                  srcSet="/assets/novum-640.webp 640w, /assets/novum-1024.webp 1024w, /assets/novum-1400.webp 1400w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1400}
                  height={900}
                  decoding="async"
                  loading="lazy"
                  className="dc9943b5"
                  alt="Novum build screen with a task card, progress notes and a terminal panel"
                />
              </div>{' '}
              <p className="d2240b9e">
                {'03 · Local models '}
                <span className="d291b3e9">{'· Working build'}</span>
              </p>{' '}
              <h3 className="d2ec1f58">{'Novum'}</h3>{' '}
              <p className="d3f1bf2f">
                {
                  'A local-first Mac desk for working with AI models. A small model plans and a larger one does the work, both on the device, with cloud models optional. The goal is a more refined way to tell an AI what you want.'
                }
              </p>{' '}
              <p className="db20dc21">{'[BENCHMARK: local model vs cloud on the same tasks]'}</p>{' '}
              <p className="dd5526a4">
                <strong className="d21a1be8">{'How it was built:'}</strong>
                {
                  ' AI agents wrote most of the code under my direction. My part: the Brain and Body idea of pairing a small model with a large one, the lesson-a-day coach, and the rule that it must work with no cloud credits.'
                }
              </p>{' '}
              <div className="d2f45885">
                <a className="d535d683" href="/work/novum/">
                  {'Case study →'}
                </a>
                <span data-placeholder="true" className="d535d683">
                  {'[DEMO LINK]'}
                </span>
                <span data-placeholder="true" className="d535d683">
                  {'[CODE LINK]'}
                </span>
              </div>{' '}
            </article>{' '}
            <article className="dc8222b6" id="p4">
              {' '}
              <div className="de0f1b89">
                <img
                  src="/assets/mission-control-cropped-1440.webp"
                  srcSet="/assets/mission-control-cropped-640.webp 640w, /assets/mission-control-cropped-1024.webp 1024w, /assets/mission-control-cropped-1440.webp 1440w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1440}
                  height={860}
                  decoding="async"
                  loading="lazy"
                  className="dc9943b5"
                  alt="Mission Control showing the agent fleet as an isometric pixel-art office"
                />
              </div>{' '}
              <p className="d2240b9e">
                {'04 · Agent orchestration '}
                <span className="d291b3e9">{'· Working build'}</span>
              </p>{' '}
              <h3 className="d2ec1f58">{'Mission Control'}</h3>{' '}
              <p className="d3f1bf2f">
                {
                  'A Mac app that shows my fleet of 41 single-purpose agents as a studio office, run under written approval rules.'
                }
              </p>{' '}
              <p className="db20dc21">{'Electron · TypeScript · 161 tests passing'}</p>{' '}
              <p className="dd5526a4">
                <strong className="d21a1be8">{'How it was built:'}</strong>
                {
                  ' I wrote the rules the agents follow: the approval tiers, the chain of command and the usage limits. AI agents wrote most of the code, and I approved every merge and install.'
                }
              </p>{' '}
              <div className="d2f45885">
                <a className="d535d683" href="/work/mission-control/">
                  {'Case study →'}
                </a>
                <span data-placeholder="true" className="d535d683">
                  {'[DEMO LINK]'}
                </span>
                <span data-placeholder="true" className="d535d683">
                  {'[CODE LINK]'}
                </span>
              </div>{' '}
            </article>{' '}
            <article className="dc8222b6" id="p5">
              {' '}
              <div className="de0f1b89">
                <svg
                  className="db81cc42"
                  viewBox="0 0 320 200"
                  preserveAspectRatio="xMidYMid slice"
                  role="img"
                  aria-label="Illustration of PenTesting: a list of test probes and a shield"
                >
                  <rect width="320" height="200" style={{ fill: 'var(--paper-2)' }}></rect>
                  <rect x="14" y="18" width="70" height="8" rx="4" style={{ fill: 'var(--ink)' }}></rect>
                  <circle
                    cx="26"
                    cy="50"
                    r="7"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--green-tint)', stroke: 'var(--green)' }}
                  ></circle>
                  <rect x="42" y="46" width="84" height="5" rx="2.5" style={{ fill: 'var(--line-strong)' }}></rect>
                  <rect x="42" y="55" width="60" height="3" rx="1.5" style={{ fill: 'var(--rule)' }}></rect>
                  <circle
                    cx="26"
                    cy="76"
                    r="7"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--green-tint)', stroke: 'var(--green)' }}
                  ></circle>
                  <rect x="42" y="72" width="66" height="5" rx="2.5" style={{ fill: 'var(--line-strong)' }}></rect>
                  <rect x="42" y="81" width="42" height="3" rx="1.5" style={{ fill: 'var(--rule)' }}></rect>
                  <circle
                    cx="26"
                    cy="102"
                    r="7"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--amber-tint)', stroke: 'var(--amber)' }}
                  ></circle>
                  <rect x="42" y="98" width="92" height="5" rx="2.5" style={{ fill: 'var(--line-strong)' }}></rect>
                  <rect x="42" y="107" width="68" height="3" rx="1.5" style={{ fill: 'var(--rule)' }}></rect>
                  <circle
                    cx="26"
                    cy="128"
                    r="7"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--green-tint)', stroke: 'var(--green)' }}
                  ></circle>
                  <rect x="42" y="124" width="72" height="5" rx="2.5" style={{ fill: 'var(--line-strong)' }}></rect>
                  <rect x="42" y="133" width="48" height="3" rx="1.5" style={{ fill: 'var(--rule)' }}></rect>
                  <circle
                    cx="26"
                    cy="154"
                    r="7"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--green-tint)', stroke: 'var(--green)' }}
                  ></circle>
                  <rect x="42" y="150" width="80" height="5" rx="2.5" style={{ fill: 'var(--line-strong)' }}></rect>
                  <rect x="42" y="159" width="56" height="3" rx="1.5" style={{ fill: 'var(--rule)' }}></rect>
                  <path
                    d="M246 44 L290 58 V104 C290 134 268 152 246 162 C224 152 202 134 202 104 V58 Z"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    style={{ fill: 'var(--green-tint)', stroke: 'var(--green)' }}
                  ></path>
                  <polyline
                    points="226,104 240,118 268,86"
                    fill="none"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ stroke: 'var(--green)' }}
                  ></polyline>
                  <text
                    x="312"
                    y="192"
                    textAnchor="end"
                    fontFamily="var(--font-sans)"
                    fontSize="8"
                    style={{ fill: 'var(--ink-3)' }}
                  >
                    {'Illustration'}
                  </text>
                </svg>
              </div>{' '}
              <p className="d2240b9e">
                {'05 · Security testing '}
                <span className="d291b3e9">{'· Early stage'}</span>
              </p>{' '}
              <h3 className="d2ec1f58">{'PenTesting'}</h3>{' '}
              <p className="d3f1bf2f">
                {
                  'Runtime security testing that finds and reports problems, never exploits them, and runs only on software I own.'
                }
              </p>{' '}
              <p className="db20dc21">
                {'Early stage · first run on a practice target on my own machine: safety guard passed 6 of 6 checks'}
              </p>{' '}
              <p className="dd5526a4">
                <strong className="d21a1be8">{'How it was built:'}</strong>
                {
                  ' AI agents wrote most of the code under my direction. My part: the scope: find and report only, never exploit, and only on software I own.'
                }
              </p>{' '}
              <div className="d2f45885">
                <a className="d535d683" href="/work/pentesting/">
                  {'Case study →'}
                </a>
                <span data-placeholder="true" className="d535d683">
                  {'[DEMO LINK]'}
                </span>
                <span data-placeholder="true" className="d535d683">
                  {'[CODE LINK]'}
                </span>
              </div>{' '}
            </article>{' '}
            <article className="dc8222b6" id="p6">
              {' '}
              <div className="de0f1b89">
                <svg
                  className="db81cc42"
                  viewBox="0 0 320 200"
                  preserveAspectRatio="xMidYMid slice"
                  role="img"
                  aria-label="Illustration of Quantum lab: a circuit with gates"
                >
                  <rect width="320" height="200" style={{ fill: 'var(--paper-2)' }}></rect>
                  <rect x="14" y="18" width="76" height="8" rx="4" style={{ fill: 'var(--ink)' }}></rect>
                  <line
                    x1="24"
                    y1="60"
                    x2="296"
                    y2="60"
                    strokeWidth="1.5"
                    style={{ stroke: 'var(--line-strong)' }}
                  ></line>
                  <line
                    x1="24"
                    y1="100"
                    x2="296"
                    y2="100"
                    strokeWidth="1.5"
                    style={{ stroke: 'var(--line-strong)' }}
                  ></line>
                  <line
                    x1="24"
                    y1="140"
                    x2="296"
                    y2="140"
                    strokeWidth="1.5"
                    style={{ stroke: 'var(--line-strong)' }}
                  ></line>
                  <rect
                    x="47"
                    y="47"
                    width="26"
                    height="26"
                    rx="5"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--white)', stroke: 'var(--ink)' }}
                  ></rect>
                  <rect x="54" y="58" width="12" height="4" rx="2" style={{ fill: 'var(--ink)' }}></rect>
                  <rect
                    x="47"
                    y="127"
                    width="26"
                    height="26"
                    rx="5"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--white)', stroke: 'var(--ink)' }}
                  ></rect>
                  <rect x="54" y="138" width="12" height="4" rx="2" style={{ fill: 'var(--ink)' }}></rect>
                  <line x1="110" y1="60" x2="110" y2="100" strokeWidth="2" style={{ stroke: 'var(--green)' }}></line>
                  <circle cx="110" cy="60" r="5" style={{ fill: 'var(--green)' }}></circle>
                  <circle
                    cx="110"
                    cy="100"
                    r="10"
                    strokeWidth="2"
                    style={{ fill: 'var(--paper-2)', stroke: 'var(--green)' }}
                  ></circle>
                  <line x1="170" y1="100" x2="170" y2="140" strokeWidth="2" style={{ stroke: 'var(--green)' }}></line>
                  <circle cx="170" cy="100" r="5" style={{ fill: 'var(--green)' }}></circle>
                  <circle
                    cx="170"
                    cy="140"
                    r="10"
                    strokeWidth="2"
                    style={{ fill: 'var(--paper-2)', stroke: 'var(--green)' }}
                  ></circle>
                  <rect
                    x="207"
                    y="47"
                    width="26"
                    height="26"
                    rx="5"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--white)', stroke: 'var(--ink)' }}
                  ></rect>
                  <rect x="214" y="58" width="12" height="4" rx="2" style={{ fill: 'var(--ink)' }}></rect>
                  <rect
                    x="258"
                    y="47"
                    width="30"
                    height="26"
                    rx="5"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--green-tint)', stroke: 'var(--green)' }}
                  ></rect>
                  <path
                    d="M264 66 A9 9 0 0 1 282 66"
                    fill="none"
                    strokeWidth="1.5"
                    style={{ stroke: 'var(--green)' }}
                  ></path>
                  <line x1="273" y1="66" x2="280" y2="54" strokeWidth="1.5" style={{ stroke: 'var(--green)' }}></line>
                  <rect
                    x="258"
                    y="87"
                    width="30"
                    height="26"
                    rx="5"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--green-tint)', stroke: 'var(--green)' }}
                  ></rect>
                  <path
                    d="M264 106 A9 9 0 0 1 282 106"
                    fill="none"
                    strokeWidth="1.5"
                    style={{ stroke: 'var(--green)' }}
                  ></path>
                  <line x1="273" y1="106" x2="280" y2="94" strokeWidth="1.5" style={{ stroke: 'var(--green)' }}></line>
                  <rect
                    x="258"
                    y="127"
                    width="30"
                    height="26"
                    rx="5"
                    strokeWidth="1.5"
                    style={{ fill: 'var(--green-tint)', stroke: 'var(--green)' }}
                  ></rect>
                  <path
                    d="M264 146 A9 9 0 0 1 282 146"
                    fill="none"
                    strokeWidth="1.5"
                    style={{ stroke: 'var(--green)' }}
                  ></path>
                  <line x1="273" y1="146" x2="280" y2="134" strokeWidth="1.5" style={{ stroke: 'var(--green)' }}></line>
                  <text
                    x="312"
                    y="192"
                    textAnchor="end"
                    fontFamily="var(--font-sans)"
                    fontSize="8"
                    style={{ fill: 'var(--ink-3)' }}
                  >
                    {'Illustration'}
                  </text>
                </svg>
              </div>{' '}
              <p className="d2240b9e">
                {'06 · Learning '}
                <span className="d291b3e9">{'· Working build'}</span>
              </p>{' '}
              <h3 className="d2ec1f58">{'Quantum lab'}</h3>{' '}
              <p className="d3f1bf2f">
                {'Numbered interactive lessons in quantum computing, each with its own tests.'}
              </p>{' '}
              <p className="db20dc21">{'78 labs · 754 tests'}</p>{' '}
              <p className="dd5526a4">
                <strong className="d21a1be8">{'How it was built:'}</strong>
                {
                  ' AI agents wrote most of the code under my direction. My part: the choice of topics, the small-step lab format, and the rule that every lab has tests.'
                }
              </p>{' '}
              <div className="d2f45885">
                <a className="d535d683" href="/work/quantum-lab/">
                  {'Case study →'}
                </a>
                <span data-placeholder="true" className="d535d683">
                  {'[DEMO LINK]'}
                </span>
                <span data-placeholder="true" className="d535d683">
                  {'[CODE LINK]'}
                </span>
              </div>{' '}
            </article>{' '}
            <article className="dc8222b6" id="p7">
              {' '}
              <div className="de0f1b89">
                <img
                  src="/assets/prompt-builder-1280.webp"
                  srcSet="/assets/prompt-builder-640.webp 640w, /assets/prompt-builder-1024.webp 1024w, /assets/prompt-builder-1280.webp 1280w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1280}
                  height={800}
                  decoding="async"
                  loading="lazy"
                  className="dc9943b5"
                  alt="Prompt Builder, first version: guided questions on the left and the live prompt on the right"
                />
              </div>{' '}
              <p className="d2240b9e">
                {'07 · New project '}
                <span className="d291b3e9">{'· Working second version'}</span>
              </p>{' '}
              <h3 className="d2ec1f58">{'Prompt Builder'}</h3>{' '}
              <p className="d3f1bf2f">
                {
                  'A guided helper for writing clear prompts. You pick a layout for the answer and edit its parts, answer questions from easy to hard, and the prompt rewrites itself for where it is going: a chat assistant, a coding agent or an automated workflow. It also lists what the AI would have to guess.'
                }
              </p>{' '}
              <p className="db20dc21">{'One file, no dependencies · runs in any browser · [FINAL NAME]'}</p>{' '}
              <p className="dd5526a4">
                <strong className="d21a1be8">{'How it was built:'}</strong>
                {
                  ' Claude wrote this first version from my description of the idea. My part so far: the concept, the experience levels, the easy-to-hard question flow and the editable layouts that change with the model or agent.'
                }
              </p>{' '}
              <div className="d2f45885">
                <a className="d535d683" href="https://claude.ai/artifact/GoHJphWe1PBj7H5B77zqRx">
                  {'Try it →'}
                </a>
                <span data-placeholder="true" className="d535d683">
                  {'[CODE LINK]'}
                </span>
              </div>{' '}
            </article>{' '}
          </div>{' '}
        </section>{' '}
        <section className="dc6f5614" id="demo">
          {' '}
          <MainPageInteractive />{' '}
        </section>{' '}
        <section className="d8fbb231" id="more">
          {' '}
          <div className="d8999716">
            {' '}
            <h2 className="d3eacecf">{'More projects'}</h2>{' '}
            <p className="d3f1bf2f">{'Five smaller builds that show range.'}</p>{' '}
            <a className="d4bc5054" href="/projects/">
              {'See all 39 projects →'}
            </a>{' '}
            <a className="d4bc5054" href="/story/">
              {'Timeline and how they connect →'}
            </a>{' '}
          </div>{' '}
          <div className="dcc5ee96">
            {' '}
            <div className="d3c182b5">
              <span className="dbd7b4f0">{'08'}</span>
              <span className="d4217458">{'Grid Down'}</span>
              <span className="de11e2f1">{'An offline emergency hub for one household'}</span>
              <span className="d7d27975">{'In progress · 195 tests'}</span>
            </div>{' '}
            <div className="d3c182b5">
              <span className="dbd7b4f0">{'09'}</span>
              <span className="d4217458">{'ashline'}</span>
              <span className="de11e2f1">{'An original stealth-action game prototype'}</span>
              <span className="d7d27975">{'In progress · Rust · Bevy · 286 tests'}</span>
            </div>{' '}
            <div className="d3c182b5">
              <span className="dbd7b4f0">{'10'}</span>
              <span className="d4217458">{'Decompiler Desk'}</span>
              <span className="de11e2f1">{'A clean-room workbench for studying open-source software'}</span>
              <span className="d7d27975">{'Working build · Mac app'}</span>
            </div>{' '}
            <div className="d3c182b5">
              <span className="dbd7b4f0">{'11'}</span>
              <span className="d4217458">{'Physical AI'}</span>
              <span className="de11e2f1">
                {'A follow-me drone trained in simulation, and a camera watchdog for my dog'}
              </span>
              <span className="d7d27975">{'In progress'}</span>
            </div>{' '}
            <div className="d9798471">
              <span className="dbd7b4f0">{'12'}</span>
              <span className="d4217458">{'6StarsWanted'}</span>
              <span className="de11e2f1">
                {
                  'An unofficial fan hub for an upcoming game: map, news, timeline and trackers, with a source on every line'
                }
              </span>
              <span className="dee7071e">
                <a className="d81595a9" href="https://6starswanted.com">
                  {'Live · 6starswanted.com →'}
                </a>
              </span>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d0fc7173" id="experience">
          {' '}
          <div className="df4fd9c6">
            {' '}
            <h2 className="d3eacecf">{'Skills'}</h2>{' '}
            <p className="d3f1bf2f">
              <strong className="d49274d6">{'Languages:'}</strong>
              {' Python, TypeScript, Swift, Java, C++, Rust, SQL'}
            </p>{' '}
            <p className="d3f1bf2f">
              <strong className="d49274d6">{'Tools:'}</strong>
              {' Electron, Next.js, Firestore, Ollama, MLX'}
            </p>{' '}
            <p className="d3f1bf2f">
              <strong className="d49274d6">{'Hardware:'}</strong>
              {' Rack builds, fiber and ethernet cabling, custom circuit boards'}
            </p>{' '}
          </div>{' '}
          <div className="dc38f297">
            {' '}
            <h2 className="d4156bd9">{'Experience and education'}</h2>{' '}
            <div className="d96d85e5">
              <div className="d34f1148">
                <div className="d21a1be8">{'Datacenter Technician'}</div>
                <div className="d291b3e9">{'Akkodis, on assignment at Google · Leesburg, Virginia'}</div>
              </div>
              <div className="dee8035b">{'Sep 2025 to present'}</div>
            </div>{' '}
            <div className="d96d85e5">
              <div className="d34f1148">
                <div className="d21a1be8">{'Team Member and Systems Administrator'}</div>
                <div className="d291b3e9">{'DMV Iron Gym · Falls Church, Virginia'}</div>
              </div>
              <div className="dee8035b">{'Jul 2024 to present'}</div>
            </div>{' '}
            <div className="d96d85e5">
              <div className="d34f1148">
                <div className="d21a1be8">{'Technical Data Entry Clerk'}</div>
                <div className="d291b3e9">{'Westat · Rockville, Maryland'}</div>
              </div>
              <div className="dee8035b">{'Jun 2023 to Oct 2023'}</div>
            </div>{' '}
            <div className="d1eb2ae2">
              <div className="d34f1148">
                <div className="d21a1be8">{'Computer Science degree'}</div>
                <div className="d291b3e9">{'Frostburg State University · Frostburg, Maryland'}</div>
              </div>
              <div className="dee8035b">{'Expected Jun 2027'}</div>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="dc6f5614" id="about">
          {' '}
          <div className="dfb63ef7">
            {' '}
            <div className="d5a94a02">
              {' '}
              <h2 className="dfbfe816">{'About'}</h2>{' '}
              <p className="d49b1a39">
                {
                  'I work as a datacenter technician on assignment at Google and I am finishing a computer science degree at Frostburg State University, graduating June 2027. I am open to roles across AI, software, infrastructure and hardware, where the work is building real systems and measuring whether they hold up.'
                }
              </p>{' '}
              <p className="d3f1bf2f">
                {
                  'I also run the systems at DMV Iron Gym in Falls Church, where I am building an iOS app for real-time gym management.'
                }
              </p>{' '}
              <blockquote className="d1c70769">
                {'[ONE SENTENCE FROM THE DMV IRON OWNER ABOUT THE TOOLS YOU BUILT, WITH PERMISSION]'}
              </blockquote>{' '}
              <a className="d4bc5054" href="/how-i-work/">
                {'Read: how I work with AI →'}
              </a>{' '}
            </div>{' '}
            <div className="db0fd4dd">
              {' '}
              <div className="dd08feb7">
                <h3 className="d77c7927">{'Plan first, then act'}</h3>
                <p className="d3f1bf2f">
                  {
                    'Every agent shows a written plan and waits for approval before it moves, merges or installs anything.'
                  }
                </p>
              </div>{' '}
              <div className="dd08feb7">
                <h3 className="d77c7927">{'Local first'}</h3>
                <p className="d3f1bf2f">
                  {
                    'Apps run on my own machines and keep their data there. Nothing binds to a public address by default.'
                  }
                </p>
              </div>{' '}
              <div className="dd08feb7">
                <h3 className="d77c7927">{'Measure it'}</h3>
                <p className="d3f1bf2f">{'Each project ships with tests and a number that says whether it works.'}</p>
              </div>{' '}
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="dfb63ef7" id="contact">
          {' '}
          <div className="d01bef50">
            {' '}
            <h2 className="dfbfe816">{'Hiring, or want to see a demo live?'}</h2>{' '}
            <p className="dee00c02">{'Send a note and I will reply within [REPLY TIME].'}</p>{' '}
            <div className="d5edc67a">
              {' '}
              <a className="db1ef2e0" href="/one-page/">
                {'One-page summary to print'}
              </a>
              <a className="db1ef2e0" href="https://github.com/jefe4">
                {'GitHub: jefe4'}
              </a>{' '}
              <span data-placeholder="true" className="db1ef2e0">
                {'[LINKEDIN LINK]'}
              </span>{' '}
            </div>{' '}
          </div>{' '}
          <ContactForm className="d2401389">
            {' '}
            <div className="d620e22a">
              <label className="d98d1235" htmlFor="c-name">
                {'Name'}
              </label>
              <input className="db4412b2" id="c-name" type="text" autoComplete="name" />
            </div>{' '}
            <div className="d620e22a">
              <label className="d98d1235" htmlFor="c-email">
                {'Email'}
              </label>
              <input className="db4412b2" id="c-email" type="email" autoComplete="email" />
            </div>{' '}
            <div className="d620e22a">
              <label className="d98d1235" htmlFor="c-msg">
                {'What are you working on?'}
              </label>
              <textarea className="de5772b2" id="c-msg" rows={4} />
            </div>{' '}
            <MailtoButton className="dfeb4cca">{'Send message'}</MailtoButton>{' '}
          </ContactForm>{' '}
        </section>{' '}
      </main>{' '}
      <footer className="dc34dde5">
        {' '}
        <div className="dac3d14f">
          {' '}
          <span>{'© 2026 Jeffrey Gomez'}</span> <span>{'Arlington, Virginia'}</span>{' '}
        </div>{' '}
      </footer>{' '}
    </div>
  );
}
