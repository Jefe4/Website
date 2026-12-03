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
            <span className="de8abef0">{'40'}</span>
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
            <span className="de8abef0">{'19'}</span>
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
            <span className="de8abef0">{'9'}</span>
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
            <span className="de8abef0">{'4'}</span>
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
                    'Electron and React desktop app with a web build on Vercel. Public sources such as GDELT, USGS, NOAA and SEC EDGAR. No account and no tracking.'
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
                    'Next.js public site on Vercel plus an Electron Mac app. Official status feeds, CISA KEV and GitHub advisories. The Mac app keeps its data on your machine.'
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
                    'Electron app. Latest local version 0.12.5; the installed copy is 0.11.0. A small local model plans and a larger one does the work, through Ollama or MLX. Paid cloud models, including an Amazon Ergo preset, are optional, off by default, and store no key.'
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
                  {'Electron, React 18, TypeScript and PixiJS 8. 161 automated tests.'}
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
                    'Surveyor, a standard-library Python scanner with the scope check in code: exact host and port, GET/HEAD/OPTIONS only, rate limits, a stop file, and secret redaction before anything is saved. 105 tests, all against local fixture servers. A written charter is still a draft, and no real target has been tested.'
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
                  height={1125}
                  decoding="async"
                  loading="lazy"
                  className="d8b719a1"
                  alt="Quantum lab circuit editor: a two-qubit Bell circuit, probability bars and Bloch spheres, with the guided-lab list on the left and the optional local tutor on the right"
                />
                <p className="dd74c77a">
                  {'An offline, in-browser quantum computing lab with 82 guided labs, from Bell states and Grover through stabilizer codes, MBQC and fault tolerance to 2026 frontiers.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'vanilla JS/HTML/CSS, a hand-written statevector simulator (up to 5 qubits) and a CHP stabilizer simulator, a single-HTML Node build, 763 Node tests and Playwright, a local Ollama tutor, Vercel.'}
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
                    'One HTML file with no dependencies, served on this site at /prompt-builder/. Rewrites the prompt for a chat assistant, a coding agent or an automated workflow.'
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
                  {'Commute is a way-home router for the DC / Northern Virginia area. I built it as an Electron, TypeScript and MapLibre app on self-hosted Valhalla and OpenStreetMap, with a slider that trades highways against side streets, toll estimates and a weather-aware risk view. The hosted demo is a static site on Vercel running recorded routes plus live National Weather Service data. It is built local-first, with privacy checks that block addresses and precise coordinates from shipping.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Electron, TypeScript, MapLibre GL, Valhalla, OpenStreetMap, Vercel.'}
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
              <p className="d1c7971f">{'BAY 03 · 5 UNITS'}</p>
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
                    'Node core with a plain HTML and JavaScript screen. A local model answers and each answer is checked against its source. 195 tests.'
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
                  {'Python standard library only, version 2.0. Read-only, works offline, with alerts and a dashboard.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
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
                <span className="d9eb18b0">{'Working build'}</span>{' '}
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
                  {'Python standard library, one HTML launcher page and an optional DNS blocklist.'}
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
                    'Python with a MobileNetV3-Small image classifier. Built on the Mac first, with a Raspberry Pi body planned.'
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
                    'Plans for a drone that follows a person. Everything is tested in simulation and nothing flies for real.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Simulation first, with designs, a parts list and training runs kept in one vault.'}
                </p>{' '}
              </div>{' '}
            </div>
          </section>
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 06 · 2 UNITS'}</p>
              <h2 className="dc177ba4">{'Money'}</h2>
              <p className="d68bd2b2">{'Practice only. No real money is involved.'}</p>
            </div>{' '}
            <div className="dd9bbbbd" style={{ opacity: v.f_rest }}>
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
                <span className="dead369a" aria-hidden="true"></span> <span className="db2e8cdc">{'Trading Desk'}</span>{' '}
                <span className="deadfbb7">{'Not working yet'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m33}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p33 }}>
                {' '}
                <p className="dd74c77a">
                  {'A practice desk for watching public prediction markets and keeping an honest score. Being rebuilt.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Electron app. Paper trading only, with live trading locked off. A companion market-making lab has 27 unit tests.'
                  }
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
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Income Plan'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m34}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p34 }}>
                {' '}
                <p className="dd74c77a">{'A calculator for a personal budget plan.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Plain JavaScript functions with tests, so the sums can be re-checked offline.'}
                </p>{' '}
              </div>{' '}
            </div>
          </section>
        </div>{' '}
        <div className="d684a440">
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 02 · 9 UNITS'}</p>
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
                    'A personal checker for a Mac that looks for signs of malware and risky settings, then shows alerts so a person can decide what to do. Nothing is deleted. It has been built and tested on a Linux machine and is not yet installed on my Mac.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Python collectors and 34 behaviour rules plus YARA, OSV and indicator feeds; an Electron menu-bar app with a health score, Trust/Ignore, and quarantine that only moves a file after a typed confirmation (and Touch ID on a Mac) into ~/trashclute, with Restore. The app is blocked from making network connections. 202 automated checks passing on the box prototype.'
                  }
                </p>{' '}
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
                    'Scheduled helpers that each do one job, write a daily report and suggest their own improvements for me to approve.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python. Each unit runs a plan, execute, report, review and propose loop. 66 tests passing.'}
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
                    'Mac app, version 2.4.0, MIT licence. Pure JavaScript parsers for Mach-O, ELF and PE, Capstone disassembly, a slice picker for universal Mac binaries, search and cross-references, a case-file export, and a local model whose every claim must point to an address. 139 tests plus 63 end-to-end checks.'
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
                  {'Watches the tools I depend on and tells me when a new version comes out.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Zero-dependency Python command-line tool. Read-only, no sign-in tokens.'}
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
                  {'Python scanner for secrets, private file paths and large files, plus licence and README templates.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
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
                <span className="d3dbd9f1" aria-hidden="true"></span>{' '}
                <span className="db2e8cdc">{'Strategy Graph'}</span> <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m14}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p14 }}>
                {' '}
                <p className="dd74c77a">{'A clickable map of 42 strategies and how they relate to each other.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Single HTML page using vis-network, with JSON data and a Python validator.'}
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
                <span className="db2e8cdc">{'Datasets and Models Watch'}</span>{' '}
                <span className="db6e8d27">{'Prototype'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m15}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p15 }}>
                {' '}
                <p className="dd74c77a">{'A regular digest of new AI models and research papers.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python standard library script reading the Hugging Face Hub and arXiv feeds.'}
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
                <span className="db2e8cdc">{'Teaching Factory'}</span> <span className="db6e8d27">{'Prototype'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m16}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p16 }}>
                {' '}
                <p className="dd74c77a">{'Turns a page of research notes into a lesson outline with a quiz.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python standard library script.'}
                </p>{' '}
              </div>{' '}
            </div>
          </section>
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 04 · 6 UNITS'}</p>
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
                    'A personal research tracker: click a part of the body and see related studies. For learning only, not medical advice.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Local-first app in Python and JavaScript with a Rust component, with unit tests on each part.'}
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
                  {'Searches PubMed, bioRxiv and Europe PMC.'}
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
                  {'A short weekday digest for the gym: new studies, equipment news and popular claims checked.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python scripts that remove duplicates and run quality checks. At most eight items a day.'}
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
                  {'A phone app idea for DMV Iron Gym: scan a code on a machine to see how to use it.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'iOS concept with QR lookup, machine cards and a 3D gym scene placeholder.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_early }}>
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
                <span className="db6e5fd6" aria-hidden="true"></span> <span className="db2e8cdc">{'Gym App'}</span>{' '}
                <span className="d75b6323">{'Idea'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m27}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p27 }}>
                {' '}
                <p className="dd74c77a">{'Floor tools for gym staff.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'No code yet.'}
                </p>{' '}
              </div>{' '}
            </div>
          </section>
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 05 · 5 UNITS'}</p>
              <h2 className="dc177ba4">{'Games, sports and media'}</h2>
              <p className="d68bd2b2">{'Things built for fun that still needed real engineering.'}</p>
            </div>{' '}
            <div className="dd9bbbbd" style={{ opacity: v.f_live }}>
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
                <span className="da02ce09" aria-hidden="true"></span> <span className="db2e8cdc">{'6StarsWanted'}</span>{' '}
                <span className="d0448c91">{'Live'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m28}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p28 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'An unofficial fan site that gathers news, a map and a timeline for an upcoming game, with a source on every line.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Public site on Vercel with its own domain.'}
                </p>{' '}
                <div className="d192902f">
                  <a className="df3ae3f2" href="https://6starswanted.com">
                    {'Open live →'}
                  </a>
                </div>
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_rest }}>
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
                <span className="dead369a" aria-hidden="true"></span> <span className="db2e8cdc">{'ashline'}</span>{' '}
                <span className="deadfbb7">{'Paused'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m29}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p29 }}>
                {' '}
                <p className="dd74c77a">
                  {'An original stealth-action game prototype with its own maps and code.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Rust with the Bevy engine. 286 tests.'}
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
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Gamecast'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m30}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p30 }}>
                {' '}
                <p className="dd74c77a">
                  {'Follow a live game as a 3D field view, with a calendar of every sports event.'}
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Electron app, 2D-to-3D game view, sports calendar and calendar-file export, field-journal interface. About 810 automated checks.'
                  }
                </p>{' '}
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
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Anchor'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m31}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p31 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'A private reflection and learning app made as a gift for one person. Lessons are shown as ruled journal pages with sources on the page.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Local-first app built with Expo and Electron. TypeScript clean; lens tests and a 46-route gate passing, including crisis-check coverage. Educational only, not therapy.'
                  }
                </p>{' '}
              </div>{' '}
            </div>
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
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Human OS'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m32}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p32 }}>
                {' '}
                <p className="dd74c77a">
                  {
                    'A private library of reflective lessons from philosophy and psychology that works offline, plus a Field Journal that can put two ways of living side by side.'
                  }
                </p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {
                    'Offline lesson packs and a Field Journal screen. 57 tests passing on the current portfolio branch, with a separate review step before any change is merged.'
                  }
                </p>{' '}
              </div>{' '}
            </div>
          </section>
          <section className="dd3a44d5">
            {' '}
            <div className="d839b133">
              <p className="d1c7971f">{'BAY 07 · 5 UNITS'}</p>
              <h2 className="dc177ba4">{'Foundations'}</h2>
              <p className="d68bd2b2">{'Classic pieces of software rebuilt from scratch to learn how they work.'}</p>
            </div>{' '}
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
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Bitácora'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m35}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p35 }}>
                {' '}
                <p className="dd74c77a">{'A small database that does not lose data if the power cuts out.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Python LSM key-value store with a CRC-checked write-ahead log and SSTables with sparse indexes.'}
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
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Llave'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m36}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p36 }}>
                {' '}
                <p className="dd74c77a">{'My own version of a popular fast data store.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Redis-compatible server in Java: RESP2 over raw TCP with virtual-thread connections.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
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
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Puerta'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m37}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p37 }}>
                {' '}
                <p className="dd74c77a">{'A web server built with no frameworks.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'HTTP/1.1 from raw Java sockets, request parsing per RFC 9112, keep-alive.'}
                </p>{' '}
              </div>{' '}
            </div>
            <div className="dd9bbbbd" style={{ opacity: v.f_work }}>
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
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Ruta'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m38}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p38 }}>
                {' '}
                <p className="dd74c77a">{'Finds the cheapest route through a network.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Go: weighted directed graphs, DFS, BFS, Dijkstra and a small query language.'}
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
                <span className="d3dbd9f1" aria-hidden="true"></span> <span className="db2e8cdc">{'Coursework'}</span>{' '}
                <span className="d9eb18b0">{'Working build'}</span>{' '}
                <span className="d4184659" aria-hidden="true">
                  {v.m39}
                </span>{' '}
              </button>{' '}
              <div className="da2019a0" style={{ display: v.p39 }}>
                {' '}
                <p className="dd74c77a">{'University work in Java, Python, C++ and SQL.'}</p>{' '}
                <p className="df2fed54">
                  <span className="dd77edda">{'under the hood › '}</span>
                  {'Includes graph search, a hash map with linear probing and a SQL database design.'}
                </p>{' '}
              </div>{' '}
            </div>
          </section>
        </div>{' '}
      </div>{' '}
    </section>
  );
}
