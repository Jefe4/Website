'use client';

import { useVals } from '@/lib/vals/Play';

// Generated from design/Play.dc.html by the box-side converter. Copy is verbatim from the design.
export default function ControlRoomPageInteractive() {
  const v = useVals();
  return (
    <section className="d37c6728">
      {' '}
      <div className="dad86fdf">
        {' '}
        <div className="d4624ff5">
          <span className="d24143d6">{'LIGHT UP'}</span>
          <button
            className="ddf3b9ea"
            type="button"
            onClick={v.g_all}
            aria-pressed={v.c_all.on}
            style={{ color: v.c_all.fg, background: v.c_all.bg, border: `1px solid ${v.c_all.bd}` }}
          >
            {'All '}
            <span className="de8abef0">{'44'}</span>
          </button>
          <button
            className="ddf3b9ea"
            type="button"
            onClick={v.g_live}
            aria-pressed={v.c_live.on}
            style={{ color: v.c_live.fg, background: v.c_live.bg, border: `1px solid ${v.c_live.bd}` }}
          >
            <span className="da0550a0" aria-hidden="true"></span>
            {'Live '}
            <span className="de8abef0">{'5'}</span>
          </button>
          <button
            className="ddf3b9ea"
            type="button"
            onClick={v.g_work}
            aria-pressed={v.c_work.on}
            style={{ color: v.c_work.fg, background: v.c_work.bg, border: `1px solid ${v.c_work.bd}` }}
          >
            <span className="d3dbd9f1" aria-hidden="true"></span>
            {'Working '}
            <span className="de8abef0">{'20'}</span>
          </button>
          <button
            className="ddf3b9ea"
            type="button"
            onClick={v.g_prog}
            aria-pressed={v.c_prog.on}
            style={{ color: v.c_prog.fg, background: v.c_prog.bg, border: `1px solid ${v.c_prog.bd}` }}
          >
            <span className="d53fd7c2" aria-hidden="true"></span>
            {'In progress '}
            <span className="de8abef0">{'14'}</span>
          </button>
          <button
            className="ddf3b9ea"
            type="button"
            onClick={v.g_early}
            aria-pressed={v.c_early.on}
            style={{ color: v.c_early.fg, background: v.c_early.bg, border: `1px solid ${v.c_early.bd}` }}
          >
            <span className="db6e5fd6" aria-hidden="true"></span>
            {'Early or idea '}
            <span className="de8abef0">{'3'}</span>
          </button>
          <button
            className="ddf3b9ea"
            type="button"
            onClick={v.g_rest}
            aria-pressed={v.c_rest.on}
            style={{ color: v.c_rest.fg, background: v.c_rest.bg, border: `1px solid ${v.c_rest.bd}` }}
          >
            <span className="dead369a" aria-hidden="true"></span>
            {'Paused '}
            <span className="de8abef0">{'2'}</span>
          </button>
        </div>{' '}
        <p className="d147cb80" role="status">
          {v.showing}
        </p>{' '}
      </div>{' '}
      <div className="d863d400">
        {' '}
        <div className="d684a440">
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 01 · 8 UNITS'}</p>
              <h2 className="dc177ba4">{'Featured'}</h2>
              <p className="d68bd2b2">{'The eight I would show first. Each has its own page.'}</p>
            </div>{' '}
            <div className="dd9bbbbd" style={{ opacity: v.f_live }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o0}
                aria-expanded={v.x0}
                style={{ background: v.b0 }}
              >
                {' '}
                <span className="d5ec0549">{'U01'}</span>
                <span className="da02ce09" aria-hidden="true"></span> <span className="db2e8cdc">{'Perspective'}</span>{' '}
                <span className="d0448c91">{'Live'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m0}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p0 }}>
                {' '}
                <img
                  src="/assets/perspective-1600.webp"
                  srcSet="/assets/perspective-640.webp 640w, /assets/perspective-1024.webp 1024w, /assets/perspective-1600.webp 1600w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1600}
                  height={1000}
                  decoding="async"
                  loading="lazy"
                  className="d8b719a1"
                  alt="Screenshot of Perspective"
                />
                <p className="dd74c77a">
                  {
                    'A calm way to follow world news: a 3D globe, a daily briefing and market prices, centred on the place you choose.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Electron and React desktop app with a web build on Vercel. Public sources such as GDELT, USGS, NOAA and SEC EDGAR. No account and no tracking. A 38-step release check passed in the 30 October 2026 QA run.'
                  }
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/perspective/">
                    {'Case study →'}
                  </a>
                  <a className="d7018fa9" href="https://perspective-web-azure.vercel.app">
                    {'Open live →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_live }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o1}
                aria-expanded={v.x1}
                style={{ background: v.b1 }}
              >
                {' '}
                <span className="d5ec0549">{'U02'}</span>
                <span className="da02ce09" aria-hidden="true"></span> <span className="db2e8cdc">{'Watchtower'}</span>{' '}
                <span className="d0448c91">{'Live'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m1}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p1 }}>
                {' '}
                <img
                  src="/assets/watchtower-status-1280.webp"
                  srcSet="/assets/watchtower-status-640.webp 640w, /assets/watchtower-status-1024.webp 1024w, /assets/watchtower-status-1280.webp 1280w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1280}
                  height={832}
                  decoding="async"
                  loading="lazy"
                  className="d8b719a1"
                  alt="Screenshot of Watchtower"
                />
                <p className="dd74c77a">
                  {
                    'Tells you quickly whether an online service you rely on is down, and which security news deserves your attention.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Next.js public site on Vercel plus an Electron Mac app. Official status feeds, CISA KEV and GitHub advisories. The Mac app keeps its data on your machine. A newer local build of the site adds plain-word explanations and a lockfile check, with 36 passing tests; it is not on the live site yet.'
                  }
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/watchtower/">
                    {'Case study →'}
                  </a>
                  <a className="d7018fa9" href="https://watchtower-web-rust.vercel.app">
                    {'Open live →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o2}
                aria-expanded={v.x2}
                style={{ background: v.b2 }}
              >
                {' '}
                <span className="d5ec0549">{'U03'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Novum'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m2}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p2 }}>
                {' '}
                <img
                  src="/assets/novum-1400.webp"
                  srcSet="/assets/novum-640.webp 640w, /assets/novum-1024.webp 1024w, /assets/novum-1400.webp 1400w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1400}
                  height={900}
                  decoding="async"
                  loading="lazy"
                  className="d8b719a1"
                  alt="Screenshot of Novum"
                />
                <p className="dd74c77a">
                  {
                    'A desk on your Mac for working with AI models that run on your own computer, so everyday work does not depend on a paid cloud service.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Electron app. A small local model plans and a larger one does the work, through Ollama or MLX, with a turn cap and a rewind for every step. The installed Mac app adds a read-only Plan mode, a confined terminal and a beginner mode where I approve every change, plus a Design board, an app dock and a local training and benchmarks bench. Paid cloud models are optional, off by default, and no key is stored.'
                  }
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/novum/">
                    {'Case study →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o3}
                aria-expanded={v.x3}
                style={{ background: v.b3 }}
              >
                {' '}
                <span className="d5ec0549">{'U04'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'Mission Control'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m3}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p3 }}>
                {' '}
                <img
                  src="/assets/mission-control-cropped-1440.webp"
                  srcSet="/assets/mission-control-cropped-640.webp 640w, /assets/mission-control-cropped-1024.webp 1024w, /assets/mission-control-cropped-1440.webp 1440w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1440}
                  height={860}
                  decoding="async"
                  loading="lazy"
                  className="d8b719a1"
                  alt="Screenshot of Mission Control"
                />
                <p className="dd74c77a">
                  {
                    'A pixel-art office where each of my AI helpers sits at a desk and shows what it is really doing right now.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Electron, React 18, TypeScript and PixiJS 8. 161 automated tests, all passing when re-run on 8 December 2026. A read-only reader turns plain-text status cards into the office.'}
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/mission-control/">
                    {'Case study →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o4}
                aria-expanded={v.x4}
                style={{ background: v.b4 }}
              >
                {' '}
                <span className="d5ec0549">{'U05'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span> <span className="db2e8cdc">{'PenTesting'}</span>{' '}
                <span className="db6e8d27">{'In progress'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m4}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p4 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'Checks my own apps for weak spots and writes up what it finds. It reports problems and never attacks anything. It has so far only been run against test servers on my computer.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Surveyor, a standard-library Python scanner with the scope check in code: exact host and port, GET/HEAD/OPTIONS only, rate limits, a stop file, and secret redaction before anything is saved. 105 tests, all against local fixture servers.'
                  }
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/pentesting/">
                    {'Project page →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_live }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o5}
                aria-expanded={v.x5}
                style={{ background: v.b5 }}
              >
                {' '}
                <span className="d5ec0549">{'U06'}</span>
                <span className="da02ce09" aria-hidden="true"></span> <span className="db2e8cdc">{'Quantum lab'}</span>{' '}
                <span className="d0448c91">{'Live'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m5}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p5 }}>
                {' '}
                <img
                  src="/assets/quantum-lab-circuit-1440.webp"
                  srcSet="/assets/quantum-lab-circuit-640.webp 640w, /assets/quantum-lab-circuit-1024.webp 1024w, /assets/quantum-lab-circuit-1440.webp 1440w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1440}
                  height={900}
                  decoding="async"
                  loading="lazy"
                  className="d8b719a1"
                  alt="Quantum lab on its light design: lab 2 of 82, Bell state entanglement, step 3 of 5, CNOT, with the lab list on the left and a two-qubit circuit showing H and CNOT"
                />
                <p className="dd74c77a">
                  {'An offline, in-browser quantum computing lab with 82 guided labs, from Bell states and Grover through stabilizer codes, MBQC and fault tolerance to 2026 frontiers.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Vanilla JavaScript, HTML and CSS. A hand-written statevector simulator (up to 5 qubits) and a CHP stabilizer simulator, a single-file build, 763 Node tests and Playwright, an optional local tutor.'}
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/quantum-lab/">
                    {'Case study →'}
                  </a>
                  <a className="df3ae3f2" href="https://quantum-lab-phi.vercel.app">
                    {'Open live →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o6}
                aria-expanded={v.x6}
                style={{ background: v.b6 }}
              >
                {' '}
                <span className="d5ec0549">{'U07'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'Prompt Builder'}</span> <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m6}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p6 }}>
                {' '}
                <img
                  src="/assets/prompt-builder-1280.webp"
                  srcSet="/assets/prompt-builder-640.webp 640w, /assets/prompt-builder-1024.webp 1024w, /assets/prompt-builder-1280.webp 1280w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1280}
                  height={800}
                  decoding="async"
                  loading="lazy"
                  className="d8b719a1"
                  alt="Screenshot of Prompt Builder"
                />
                <p className="dd74c77a">
                  {
                    'Helps anyone write a clear request for an AI assistant by answering a few questions, from easy to hard.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'One HTML file with no dependencies (version 0.3), served on this site at /prompt-builder/. Thirteen guided questions in three levels. It writes the prompt for seven kinds of reader, from a chat assistant to a coding agent or a workflow step. Nothing leaves the page.'
                  }
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/prompt-builder/">
                    {'Try it →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_live }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o7}
                aria-expanded={v.x7}
                style={{ background: v.b7 }}
              >
                {' '}
                <span className="d5ec0549">{'U08'}</span>
                <span className="da02ce09" aria-hidden="true"></span> <span className="db2e8cdc">{'Commute'}</span>{' '}
                <span className="d0448c91">{'Live'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m7}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p7 }}>
                {' '}
                <img
                  src="/assets/commute-compare-1360.webp"
                  srcSet="/assets/commute-compare-640.webp 640w, /assets/commute-compare-1024.webp 1024w, /assets/commute-compare-1360.webp 1360w"
                  sizes="(max-width: 820px) 100vw, 800px"
                  width={1360}
                  height={860}
                  decoding="async"
                  loading="lazy"
                  className="d8b719a1"
                  alt="Commute compare view: two recorded routes with times, distances, highway miles and toll estimates, and no street addresses"
                />
                <p className="dd74c77a">
                  {'Plans the drive home around DC and Northern Virginia, lets you choose between highways and side streets, and helps you decide when to leave.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Electron, TypeScript and MapLibre GL on self-hosted Valhalla routing and OpenStreetMap data. The public demo is a static site running recorded routes plus live National Weather Service data. The Mac app adds route options, editable places, a when-to-leave chart and a private commute log. Privacy checks block addresses and precise coordinates from shipping.'
                  }
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/commute/">
                    {'Case study →'}
                  </a>
                  <a className="df3ae3f2" href="https://commute-dmv.vercel.app">
                    {'Open demo →'}
                  </a>
                </div>
              </div>{' '}
            </div>
          </section>
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 03 · 6 UNITS'}</p>
              <h2 className="dc177ba4">{'Home and hardware'}</h2>
              <p className="d68bd2b2">{'Projects that touch the physical world.'}</p>
            </div>{' '}
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o17}
                aria-expanded={v.x17}
                style={{ background: v.b17 }}
              >
                {' '}
                <span className="d5ec0549">{'U18'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span> <span className="db2e8cdc">{'Grid Down'}</span>{' '}
                <span className="db6e8d27">{'In progress'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m17}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p17 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'An emergency helper for one household that works with no internet: maps, guides and answers to questions.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Node core with a plain HTML and JavaScript screen and zero dependencies. A local model answers and each answer is checked against its source. 198 tests, with 1 skipped, run on weekday mornings. Maps, checklists, a readiness score and a printable go binder are built. The big offline library is checked but not downloaded. A portable device version is on paper only.'
                  }
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o18}
                aria-expanded={v.x18}
                style={{ background: v.b18 }}
              >
                {' '}
                <span className="d5ec0549">{'U19'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Supply'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m18}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p18 }}>
                {' '}
                <p className="dd74c77a">
                  {"Keeps an eye on my Mac's storage and backups, and warns me before space runs out."}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python standard library only, version 2.0. Read-only, works offline, with alerts and a dashboard. When free space drops it names the folders that grew; anything not measured is shown as unknown. 166 tests (not re-run since October). Paused since 30 October 2026. When free space drops it names the folders that grew; anything not measured is shown as unknown.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o19}
                aria-expanded={v.x19}
                style={{ background: v.b19 }}
              >
                {' '}
                <span className="d5ec0549">{'U20'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'Roku cleanup kit'}</span>{' '}
                <span className="d9eb18b0">{'Prototype'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m19}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p19 }}>
                {' '}
                <p className="dd74c77a">
                  {'Makes a Roku TV less cluttered and less nosy, with a clean launcher page on your phone.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python standard library, 30 tests against a fake TV. Dry-run by default: every request is printed instead of sent until a read-only or live flag allows it. A read-only check reports whether the TV is reachable and whether its remote control is limited, and prints the fix for each problem. An offline checklist of the privacy and home-screen settings, and an offline check that a DNS blocklist does not block the names the TV needs. A clean launcher page on your phone or Mac, with pinned and hidden apps.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o20}
                aria-expanded={v.x20}
                style={{ background: v.b20 }}
              >
                {' '}
                <span className="d5ec0549">{'U21'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span> <span className="db2e8cdc">{'Dog Watchdog'}</span>{' '}
                <span className="db6e8d27">{'In progress'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m20}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p20 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'A camera companion that learns to recognise what my husky is doing, such as sitting, and can reward it.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Python with a MobileNetV3-Small image classifier on the Mac, a safety state machine that decides when a treat may be released, and ESP32 firmware (C++, PlatformIO) for the dispenser. A circuit-board layout for the dispenser exists as a local design. A Raspberry Pi body is planned.'
                  }
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_early }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o21}
                aria-expanded={v.x21}
                style={{ background: v.b21 }}
              >
                {' '}
                <span className="d5ec0549">{'U22'}</span>
                <span className="db6e5fd6" aria-hidden="true"></span> <span className="db2e8cdc">{'Drone'}</span>{' '}
                <span className="d75b6323">{'Early stage'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m21}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p21 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'A drone that will fly by itself. I am building its brain first: a small neural network learns to hover in a physics simulator on my own computer. Nothing flies for real yet.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Reinforcement learning (PPO) in the gym-pybullet-drones simulator on a simulated 27 g Crazyflie, run locally. A replay viewer I can open in a browser shows every recorded flight, what the network sensed and commanded, and why a run crashed. Each policy is scored over 50 randomized starts per difficulty level. Two kinds of policy have been compared; the last training run stopped on 30 October with no result. Decisions are written down as short records before anything is bought or installed.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o36}
                aria-expanded={v.x36}
                style={{ background: v.b36 }}
              >
                {' '}
                <span className="d5ec0549">{'U37'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Board Lab'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m36}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p36 }}>
                {' '}
                <p className="dd74c77a">
                  {'An offline desktop and web app for learning embedded hardware: an interactive 3D electronics workbench with boards modelled in code, a virtual soldering exercise and guided wiring lessons.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'JavaScript, Three.js, Vite and Electron, packaged for Apple Silicon macOS. Nine boards and a breadboard, modelled in code (ESP32, ESP32-CAM, Raspberry Pi Pico 2, Arduino and more), each with a clickable pin map. A step-by-step virtual soldering exercise, and eighteen lessons across six tracks, the wiring ones with simplified circuit simulation. Tested with 97 Vitest unit tests, Playwright browser tests and a headless Electron launch test. Version 1.3. Personal project, 2026. Working, local only, with no public repository or live site.'}
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/board-lab/">
                    {'Project page →'}
                  </a>
                </div>
              </div>{' '}
            </div>
          </section>
        </div>{' '}
        <div className="d684a440">
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 02 · 12 UNITS'}</p>
              <h2 className="dc177ba4">{'AI tools and automation'}</h2>
              <p className="d68bd2b2">{'Smaller tools that keep the bigger projects running.'}</p>
            </div>{' '}
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o8}
                aria-expanded={v.x8}
                style={{ background: v.b8 }}
              >
                {' '}
                <span className="d5ec0549">{'U09'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span> <span className="db2e8cdc">{'Swarm'}</span>{' '}
                <span className="db6e8d27">{'Prototype'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m8}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p8 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'A personal checker for a Mac that looks for signs of malware and risky settings, then shows alerts so a person can decide what to do. Nothing is deleted. It has been built and tested on a Linux machine with sample scans, and is not yet installed on my Mac.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Python collectors and 39 behaviour and health rules, plus YARA, OSV and indicator feeds, a Mac program inspector and a decoder for hidden addresses; an Electron menu-bar app with a health score, Trust/Ignore, and a quarantine that only moves a file after a typed confirmation. 185 Python tests and 18 app tests.'
                  }
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o38}
                aria-expanded={v.x38}
                style={{ background: v.b38 }}
              >
                {' '}
                <span className="d5ec0549">{'U39'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span> <span className="db2e8cdc">{'Swarm Scan'}</span>{' '}
                <span className="db6e8d27">{'Prototype'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m38}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p38 }}>
                {' '}
                <p className="dd74c77a">
                  {"A free, local multi-agent security scanner for my own apps on localhost, with a live Electron visualizer that replays each run. It finds and reports problems and never exploits them. So far it has been tested on a practice demo app, not yet on a real app."}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {"Six agent roles: Orchestrator, HyperDirector, Surface Inspector, Scenario Proposer, Scenario Validator and Issue Validator. Findings move from suspected to confirmed, needs review or rejected. A rules-based validator, with no AI, confirms each one by repeating a safe request and comparing the response with a normal baseline, and each finding carries evidence and a confidence score. Leads from the agents are merged and de-duplicated before they are checked. The HyperDirector plans each task in 3 to 7 steps, stops agents that loop, and enforces request and time budgets. A default-deny allowlist limits it to chosen localhost ports, and responses from the scanned app are treated as untrusted data, which guards against prompt injection. Every run is saved as a JSONL event log, which the visualizer replays at up to 1300x, with each agent dot labeled by its role. It runs on local models only, with no paid cloud services. 23 of 23 tests pass. On a practice demo app it confirmed 9 findings, each listed once. Known gaps: a single pass, a fixed plan catalog and no logged-in testing. The code is in a private repository."}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o39}
                aria-expanded={v.x39}
                style={{ background: v.b39 }}
              >
                {' '}
                <span className="d5ec0549">{'U40'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Surveyor'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m39}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p39 }}>
                {' '}
                <p className="dd74c77a">
                  {'Surveyor is a security testing tool I built to check software I own.'}
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/surveyor/">
                    {'Project page →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o9}
                aria-expanded={v.x9}
                style={{ background: v.b9 }}
              >
                {' '}
                <span className="d5ec0549">{'U10'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'Local Ops Router'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m9}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p9 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'Chooses which AI model on my computer should handle a job, and switches to a backup when one is unavailable.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python standard library only, version 0.2. Read-only health checks and a fallback chain by role.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o10}
                aria-expanded={v.x10}
                style={{ background: v.b10 }}
              >
                {' '}
                <span className="d5ec0549">{'U11'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span> <span className="db2e8cdc">{'Automation'}</span>{' '}
                <span className="db6e8d27">{'In progress'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m10}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p10 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'A set of small helpers that each do one job: draft short videos, write reports and digests, and suggest their own improvements. Nothing posts or changes itself; I approve everything.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python. A core loop of plan, execute, report, review and propose with 66 automated tests, plus 29 units, 27 of them with their own tests (523 in all), as of 24 October 2026.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o11}
                aria-expanded={v.x11}
                style={{ background: v.b11 }}
              >
                {' '}
                <span className="d5ec0549">{'U12'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'Decompiler Desk'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m11}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p11 }}>
                {' '}
                <p className="dd74c77a">
                  {'A workbench for looking inside software I own, or that is open source, to learn how it was built.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Mac app, version 2.4.0 (not yet released or installed), MIT licence. Pure JavaScript parsers for Mach-O, ELF, PE, ESP32 images and asar, Capstone disassembly, a slice picker for universal Mac binaries, search and cross-references. 139 tests, last run 30 November 2026. Static analysis only; it never runs or changes a file.'
                  }
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o12}
                aria-expanded={v.x12}
                style={{ background: v.b12 }}
              >
                {' '}
                <span className="d5ec0549">{'U13'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Radar'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m12}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p12 }}>
                {' '}
                <p className="dd74c77a">
                  {'An outward watch on the tools and models my projects depend on. It notices a new release or a security advisory and tells the helper that owns the affected project.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Zero-dependency Python command-line tool. Read-only requests to public registries and release feeds, no sign-in tokens. It saves a snapshot each run and a delta mode prints only what changed since the last one. A hand-kept list of 10 outside sources is for reference only; the tool does not read it yet. A delta mode prints only what changed since the last snapshot.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o13}
                aria-expanded={v.x13}
                style={{ background: v.b13 }}
              >
                {' '}
                <span className="d5ec0549">{'U14'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Publish Kit'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m13}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p13 }}>
                {' '}
                <p className="dd74c77a">
                  {'A checklist and scanner I run before making a project public, so nothing private slips out.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python standard library scanner with nine rules for keys, tokens and private paths. It flags sensitive file names and files over 5 MB, and never prints a matched secret. Plus an MIT licence template, a recreate-this-project prompt and an eight-point checklist. It reports only: nothing in it pushes or publishes. I scan this site with it before every release. It has no automated tests of its own. This site is scanned with it before every release.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o14}
                aria-expanded={v.x14}
                style={{ background: v.b14 }}
              >
                {' '}
                <span className="d5ec0549">{'U15'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'Datasets and Models Watch'}</span>{' '}
                <span className="db6e8d27">{'Prototype'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m14}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p14 }}>
                {' '}
                <p className="dd74c77a">{'A script that writes a digest of new AI models, datasets and research papers whenever I run it.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python standard library script of about 170 lines. It reads the Hugging Face Hub for the most recently changed text-generation models and datasets and the arXiv feed for the newest AI, machine-learning and language papers, then writes a markdown digest with a triage checklist. It does not check licences. One commit on a local branch, 24 October 2026.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o15}
                aria-expanded={v.x15}
                style={{ background: v.b15 }}
              >
                {' '}
                <span className="d5ec0549">{'U16'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'Teaching Factory'}</span> <span className="db6e8d27">{'Prototype'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m15}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p15 }}>
                {' '}
                <p className="dd74c77a">{'Turns one page of my research notes into a lesson outline and a blank quiz for me to fill in.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python standard library script of about 130 lines, with no network and no installs. It reads one research note and writes a lesson stub: the source, a one-line takeaway, a summary from the first paragraph, an outline from the note\'s headings, five teaching prompts and four blank quiz questions. The stub is a draft for me to edit, not a finished lesson. Smoke-tested once on a real note in October. No HTML explainer or quiz grading yet.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o16}
                aria-expanded={v.x16}
                style={{ background: v.b16 }}
              >
                {' '}
                <span className="d5ec0549">{'U17'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'Workflow Bench'}</span> <span className="db6e8d27">{'Prototype'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m16}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p16 }}>
                {' '}
                <p className="dd74c77a">{'Chain my tools into a workflow and see every step explained in plain words and in technical terms.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    "One HTML file with no dependencies, served on this site at /workflow-bench/. A concept simulation: 13 steps on a shelf in five groups, three starter recipes, and a check that each tool's output fits the next tool's input, with a suggested tool to put between. No tool is actually run."
                  }
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/workflow-bench/">
                    {'Try it →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_early }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o43}
                aria-expanded={v.x43}
                style={{ background: v.b43 }}
              >
                {' '}
                <span className="d5ec0549">{'U44'}</span>
                <span className="db6e5fd6" aria-hidden="true"></span> <span className="db2e8cdc">{'System Check'}</span>{' '}
                <span className="d75b6323">{'Early stage'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m43}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p43 }}>
                {' '}
                <p className="dd74c77a">
                  {"A planned local tool that maps an AI setup and checks whether its context, memory and rules are current, tested and consistent."}
                </p>{' '}
              </div>{' '}
            </div>
          </section>
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 04 · 7 UNITS'}</p>
              <h2 className="dc177ba4">{'Health and gym'}</h2>
              <p className="d68bd2b2">{'Built around my own training and the gym where I work.'}</p>
            </div>{' '}
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o22}
                aria-expanded={v.x22}
                style={{ background: v.b22 }}
              >
                {' '}
                <span className="d5ec0549">{'U23'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span> <span className="db2e8cdc">{'Health'}</span>{' '}
                <span className="db6e8d27">{'In progress'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m22}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p22 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    "A local-first Mac app: click a part of the body and see related studies, plus personal training logs that stay on the machine. For learning only, not medical advice."
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {"Tauri 2 with React, TypeScript and Vite, a Rust and SQLite layer, and a Python pipeline that pulls Europe PMC. 237 front-end tests and 34 Rust tests, as of the 12 November 2026 install."}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_rest }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o23}
                aria-expanded={v.x23}
                style={{ background: v.b23 }}
              >
                {' '}
                <span className="d5ec0549">{'U24'}</span>
                <span className="dead369a" aria-hidden="true"></span> <span className="db2e8cdc">{'Hype Check'}</span>{' '}
                <span className="deadfbb7">{'Paused'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m23}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p23 }}>
                {' '}
                <p className="dd74c77a">
                  {'Paste a health claim and get the real studies behind it, plus a plain verdict.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python standard library only, about 730 lines. It pulls out the claims in a post, searches Europe PMC (which covers PubMed and the bioRxiv and medRxiv preprints), and can cross-check the counts on PubMed. It also looks for hype wording and for an AI company credited with no paper behind it. Verdicts: supported, old news repackaged, overstated, or no evidence found. A local model can help pick out the claims if one is running. It has no tests. Paused.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_rest }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o24}
                aria-expanded={v.x24}
                style={{ background: v.b24 }}
              >
                {' '}
                <span className="d5ec0549">{'U25'}</span>
                <span className="dead369a" aria-hidden="true"></span> <span className="db2e8cdc">{'Iron Brief'}</span>{' '}
                <span className="deadfbb7">{'Paused'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m24}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p24 }}>
                {' '}
                <p className="dd74c77a">
                  {'A short weekday digest for the gym: new studies, equipment news and popular claims checked. Paused since 24 October.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python standard library scripts, not installed anywhere. At most eight items a day, each with its source and a KEEP, DEBUNK or MIXED verdict on claims. Dedupe against 33 earlier briefs, a ledger of 159 items, a claim desk, weekly roll-up and an offline fallback. 145 tests (not re-run since October). Paused since 24 October 2026; the work sits on 13 local branches, none merged.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o25}
                aria-expanded={v.x25}
                style={{ background: v.b25 }}
              >
                {' '}
                <span className="d5ec0549">{'U26'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'DMV Iron Desk'}</span> <span className="db6e8d27">{'In progress'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m25}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p25 }}>
                {' '}
                <p className="dd74c77a">{"Floor maps and work orders for the gym's day-to-day operations."}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'2D desk view with floor maps and maintenance work orders.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_early }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o26}
                aria-expanded={v.x26}
                style={{ background: v.b26 }}
              >
                {' '}
                <span className="d5ec0549">{'U27'}</span>
                <span className="db6e5fd6" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'Gym Master Pro'}</span> <span className="d75b6323">{'Early stage'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m26}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p26 }}>
                {' '}
                <p className="dd74c77a">
                  {'A prototype for DMV Iron Gym: scan a code on a machine to see how to use it. It runs as a local web page with example machines. There is no phone app yet.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'A local web prototype in plain JavaScript with three example machine cards, QR deep links, a printable QR sheet, list filters and a placeholder for a future 3D view. An iOS app is planned. No real gym data or scans are in it.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o37}
                aria-expanded={v.x37}
                style={{ background: v.b37 }}
              >
                {' '}
                <span className="d5ec0549">{'U38'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span> <span className="db2e8cdc">{'Cell Explorer'}</span>{' '}
                <span className="db6e8d27">{'Prototype'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m37}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p37 }}>
                {' '}
                <p className="dd74c77a">
                  {'An offline 3D model of six kinds of cell, made for learning: click a part to read what it does, how big it really is and what the model simplifies, and play a short process. Research and education only.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'TypeScript, React, three.js (through react-three-fiber) and Vite. Six cells built entirely from code: animal, plant, bacterium, neuron, red blood cell and macrophage, with 54 clickable parts and six short process sequences, from protein synthesis to a nerve signal. The facts come from 25 sources consulted (4 abstract or excerpt only), mostly OpenStax textbooks. It runs offline, works from the keyboard and respects the reduced-motion setting. 9 data checks passed in version 1.1 on 9 December 2026. Version 1.1. Personal project, 2026. Prototype with no public repository; the app itself opens on this site at /work/cell-explorer/app/. Research and education only, not medical advice.'}
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/cell-explorer/">
                    {'Project page →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o42}
                aria-expanded={v.x42}
                style={{ background: v.b42 }}
              >
                {' '}
                <span className="d5ec0549">{'U43'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'iOS Health app'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m42}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p42 }}>
                {' '}
                <p className="dd74c77a">
                  {"A personal iPhone health app that logs sleep, workouts, daily readings, lab reports and routines on the phone and shows recovery, strain and sleep scores, trends and progress. Not medical advice."}
                </p>{' '}
              </div>{' '}
            </div>
          </section>
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 05 · 7 UNITS'}</p>
              <h2 className="dc177ba4">{'Games, sports and media'}</h2>
              <p className="d68bd2b2">{'Things built for fun that still needed real engineering.'}</p>
            </div>{' '}
            <div className="dd9bbbbd" style={{ opacity: v.f_live }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o27}
                aria-expanded={v.x27}
                style={{ background: v.b27 }}
              >
                {' '}
                <span className="d5ec0549">{'U28'}</span>
                <span className="da02ce09" aria-hidden="true"></span> <span className="db2e8cdc">{'6StarsWanted'}</span>{' '}
                <span className="d0448c91">{'Live'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m27}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p27 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'An unofficial fan site for a video game that launched on 19 November 2026: news, an interactive map of its world and a timeline, with a source on every line.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Public site on Vercel with its own domain. It brings together news, an interactive map of the game world, a timeline from the first leak to launch day, character pages, guides and trackers. It says on the page that it is unofficial and not connected to the game\'s publisher.'}
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="https://6starswanted.com">
                    {'Open live →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_prog }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o28}
                aria-expanded={v.x28}
                style={{ background: v.b28 }}
              >
                {' '}
                <span className="d5ec0549">{'U29'}</span>
                <span className="d53fd7c2" aria-hidden="true"></span> <span className="db2e8cdc">{'ashline'}</span>{' '}
                <span className="db6e8d27">{'Prototype'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m28}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p28 }}>
                {' '}
                <p className="dd74c77a">
                  {'An original stealth-action game prototype with its own maps and code.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Rust with the Bevy engine. 292 tests.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o29}
                aria-expanded={v.x29}
                style={{ background: v.b29 }}
              >
                {' '}
                <span className="d5ec0549">{'U30'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Gamecast'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m29}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p29 }}>
                {' '}
                <p className="dd74c77a">
                  {'Follow a live game as a 2D and 3D field view, with a calendar of every sports event across leagues.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Electron app with a 2D-to-3D game view, a globe of today\'s games, a sports calendar with month, week and agenda views, team filters and calendar-file export, a race replay and a field journal for notes on charts. About 810 automated checks. The hosted version is called Slate.'
                  }
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o30}
                aria-expanded={v.x30}
                style={{ background: v.b30 }}
              >
                {' '}
                <span className="d5ec0549">{'U31'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Anchor'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m30}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p30 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'A private reflection and learning app. Start from what is going on today, name a feeling, look at one event from several angles, or learn with pictures and small tools to practice. Educational only, not therapy.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Local-first app built with Expo SDK 57 (React Native 0.86) and TypeScript, with an Electron 44 shell for the Mac. No account, no server, no analytics and no AI calls. 20 lessons, 57 lenses, 46 web routes. A crisis check with 52 cases and 64 tests on the lenses engine.'
                  }
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/anchor/">
                    {'Case study →'}
                  </a>
                  <a className="df3ae3f2" href="https://anchor-preview.vercel.app">
                    {'Open live →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o31}
                aria-expanded={v.x31}
                style={{ background: v.b31 }}
              >
                {' '}
                <span className="d5ec0549">{'U32'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Human OS'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m31}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p31 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'A private, offline-first app of short ideas from many traditions. Pick what is on your mind, read a book from a shelf of 34, meet people across time, watch moving pictures that explain an idea, or write in a private journal, in English or Spanish. Educational only, not therapy.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Expo SDK 57 with React Native 0.86 and TypeScript, file-based routes, zustand for on-device state and a small Electron shell for the Mac. Content is authored JSON, and checks block invented quotes and score or streak words. 23 advisors and 57 unit tests.'
                  }
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="/work/human-os/">
                    {'Case study →'}
                  </a>
                  <a className="df3ae3f2" href="https://human-os-preview.vercel.app">
                    {'Open live →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o40}
                aria-expanded={v.x40}
                style={{ background: v.b40 }}
              >
                {' '}
                <span className="d5ec0549">{'U41'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Quotes'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m40}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p40 }}>
                {' '}
                <p className="dd74c77a">
                  {"A local Mac app for collecting, browsing and revisiting quotes, with a daily quote, search, movie quote search and labels showing how well each quote is sourced, plus a phone web version, now called Resonance, with a swipe feed, video clips, pictures and Spanish."}
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="https://quotes-preview.vercel.app">
                    {'Open live →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o41}
                aria-expanded={v.x41}
                style={{ background: v.b41 }}
              >
                {' '}
                <span className="d5ec0549">{'U42'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Podcasts'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m41}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p41 }}>
                {' '}
                <p className="dd74c77a">
                  {"A local-first Mac app that shows podcast breakdowns as cards and opens each one with its key points, project takeaways, diagrams and video clips, plus a phone web version with 38 episodes, search by section, saved episodes, a notebook and Spanish."}
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="https://podcasts-preview.vercel.app">
                    {'Open live →'}
                  </a>
                </div>{' '}
              </div>{' '}
            </div>
          </section>
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 06 · 5 UNITS'}</p>
              <h2 className="dc177ba4">{'Foundations'}</h2>
              <p className="d68bd2b2">{'Classic pieces of software rebuilt from scratch to learn how they work.'}</p>
            </div>{' '}
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o32}
                aria-expanded={v.x32}
                style={{ background: v.b32 }}
              >
                {' '}
                <span className="d5ec0549">{'U33'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Bitácora'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m32}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p32 }}>
                {' '}
                <p className="dd74c77a">{'A small database that does not lose data if the power cuts out.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python LSM key-value store, standard library only (pytest for the tests). CRC-checked write-ahead log, SSTables with sparse indexes, self-built bloom filters, an atomic manifest and size-tiered compaction. Crash tests kill a real writer process and stop at 10 named crash points, and check that every acknowledged write survives. 83 tests passed in the recorded 30 October 2026 run.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o33}
                aria-expanded={v.x33}
                style={{ background: v.b33 }}
              >
                {' '}
                <span className="d5ec0549">{'U34'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Llave'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m33}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p33 }}>
                {' '}
                <p className="dd74c77a">{'My own version of a popular fast data store.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Redis-compatible server in Java (Java 21): RESP2 over raw TCP with one virtual thread per client, a streaming decoder that copes with commands arriving one byte at a time or pipelined. Key expiry, SET options, atomic counters, and append-only-file persistence with three fsync policies, replay on startup and a background rewrite. It has its own open-addressing hash table as an alternative store. 90 tests passed in the recorded 30 October 2026 run.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o34}
                aria-expanded={v.x34}
                style={{ background: v.b34 }}
              >
                {' '}
                <span className="d5ec0549">{'U35'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Puerta'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m34}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p34 }}>
                {' '}
                <p className="dd74c77a">{'A web server built with no frameworks.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'HTTP/1.1 from raw Java sockets: request parsing per RFC 9112, keep-alive, pipelined requests, chunked request bodies and streaming responses, and the request-smuggling rules (a request with conflicting length headers gets a 400). Routes with path parameters, query strings, 404 versus 405. Static files with directory traversal blocked. Two server modes: one virtual thread per connection, or a non-blocking event loop. gzip and ETag/304 for GET and HEAD. A parser fuzz test runs with every test run. 170 tests in the recorded 30 October 2026 run.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
              {' '}
              <button
                className="dc7bf087"
                type="button"
                onClick={v.o35}
                aria-expanded={v.x35}
                style={{ background: v.b35 }}
              >
                {' '}
                <span className="d5ec0549">{'U36'}</span>
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Coursework'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m35}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p35 }}>
                {' '}
                <p className="dd74c77a">{'University work in Java, Python, C++ and SQL.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'University and personal work in Java, Python, C++ and SQL. A Java room-graph labyrinth with a depth-first search that prefers the most expensive door and a cheapest-fuel path; a Java hash map with linear probing, tombstones and collision statistics, used as a movie catalogue; a Java linked list and a file-backed book list; a C++ multi-client TCP chat; a Python knowledge graph where every edge remembers its source; and a MySQL game-library schema of 10 tables with two views and a small Flask viewer.'}
                </p>{' '}
              </div>{' '}
            </div>
          </section>
        </div>{' '}
      </div>{' '}
    </section>
  );
}
