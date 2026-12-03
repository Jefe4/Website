'use client';

import { useVals } from '@/lib/vals/Projects';

// Generated from design/Projects.dc.html by the box-side converter. Copy is verbatim from the design.
export default function ProjectsPageInteractive() {
  const v = useVals();
  return (
    <main className="d4fa4e2c" id="main-content">
      {' '}
      <div className="de911df3">
        {' '}
        <h1 className="d4583b45">
          {'Everything I have built, '}
          <em className="d7adc4f6">{'finished or not.'}</em>
        </h1>{' '}
        <p className="d1fe1efe">
          {
            '40 projects, each with an honest label for how far along it is. Every card says what the project does in plain words, and what it is made of for readers who want the detail.'
          }
        </p>{' '}
        <div className="daa7e40d">
          <span className="d5b5dd0f">{'Show me'}</span>
          <button
            className="dea7eda2"
            type="button"
            onClick={v.b0.go}
            aria-pressed={v.b0.on}
            style={{ color: v.b0.fg, background: v.b0.bg }}
          >
            {'Plain words'}
          </button>
          <button
            className="dea7eda2"
            type="button"
            onClick={v.b1.go}
            aria-pressed={v.b1.on}
            style={{ color: v.b1.fg, background: v.b1.bg }}
          >
            {'Technical detail'}
          </button>
          <button
            className="dea7eda2"
            type="button"
            onClick={v.b2.go}
            aria-pressed={v.b2.on}
            style={{ color: v.b2.fg, background: v.b2.bg }}
          >
            {'Both'}
          </button>
        </div>{' '}
      </div>{' '}
      <section className="d34f28c0" aria-label="What the labels mean">
        {' '}
        <p className="dc147a45">{'What the labels mean'}</p>{' '}
        <div className="d404e3b4">
          <div className="d70bc407">
            <span className="d96e6692">{'Live'}</span>
            <span className="d771d9d4">{'Anyone can open it on the web today.'}</span>
          </div>
          <div className="d70bc407">
            <span className="d1bc1787">{'Working build'}</span>
            <span className="d771d9d4">{'Runs on my machine and does its main job.'}</span>
          </div>
          <div className="d70bc407">
            <span className="d9b3f61d">{'In progress'}</span>
            <span className="d771d9d4">{'Parts work; the main job is not finished.'}</span>
          </div>
          <div className="d70bc407">
            <span className="d9b3f61d">{'Prototype'}</span>
            <span className="d771d9d4">{'A quick first try to test an idea.'}</span>
          </div>
          <div className="d70bc407">
            <span className="da42bad8">{'Early stage'}</span>
            <span className="d771d9d4">{'Mostly plans and first pieces.'}</span>
          </div>
          <div className="d70bc407">
            <span className="da42bad8">{'Idea'}</span>
            <span className="d771d9d4">{'Not built yet.'}</span>
          </div>
          <div className="d70bc407">
            <span className="d0cf506b">{'Paused'}</span>
            <span className="d771d9d4">{'Set aside for now.'}</span>
          </div>
          <div className="d70bc407">
            <span className="d0cf506b">{'Not working yet'}</span>
            <span className="d771d9d4">{'Being rebuilt.'}</span>
          </div>
        </div>{' '}
      </section>{' '}
      <section className="de911df3">
        {' '}
        <div className="dae8cb97">
          <h2 className="d95f82c3">{'Featured'}</h2>
          <p className="d3f1bf2f">{'The eight I would show first. Each has its own page.'}</p>
        </div>{' '}
        <div className="d7492db2">
          <article className="d1c14708">
            {' '}
            <img className="sc-thumb" src="/assets/perspective-640.webp" width={640} height={400} loading="lazy" decoding="async" alt="Perspective globe view with story clusters" />
            <div className="d151ed18">
              <span className="d6c199f8">{'01'}</span>
              <span className="d96e6692">{'Live'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Perspective'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'A calm way to follow world news: a 3D globe, a daily briefing and market prices, centred on the place you choose.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Electron and React desktop app with a web build on Vercel. Public sources such as GDELT, USGS, NOAA and SEC EDGAR. No account and no tracking.'
              }
            </p>{' '}
            <div className="d9e4ca1d">
              <a className="db6c5ccd" href="/work/perspective/">
                {'Case study →'}
              </a>
              <a className="db6c5ccd" href="https://perspective-web-azure.vercel.app">
                {'Open live →'}
              </a>
            </div>
          </article>
          <article className="d1c14708">
            {' '}
            <img className="sc-thumb" src="/assets/wt-status-640.webp" width={640} height={400} loading="lazy" decoding="async" alt="Watchtower status board with one service in trouble" />
            <div className="d151ed18">
              <span className="d6c199f8">{'02'}</span>
              <span className="d96e6692">{'Live'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Watchtower'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'Tells you quickly whether an online service you rely on is down, and which security news deserves your attention.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Next.js public site on Vercel plus an Electron Mac app. Official status feeds, CISA KEV and GitHub advisories. The Mac app keeps its data on your machine.'
              }
            </p>{' '}
            <div className="d9e4ca1d">
              <a className="db6c5ccd" href="/work/watchtower/">
                {'Case study →'}
              </a>
              <a className="db6c5ccd" href="https://watchtower-web-rust.vercel.app">
                {'Open live →'}
              </a>
            </div>
          </article>
          <article className="d1c14708">
            {' '}
            <img className="sc-thumb" src="/assets/novum-640.webp" width={640} height={411} loading="lazy" decoding="async" alt="Novum build screen with a task card and progress notes" />
            <div className="d151ed18">
              <span className="d6c199f8">{'03'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Novum'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'A desk on your Mac for working with AI models that run on your own computer, so everyday work does not depend on a paid cloud service.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Electron app. Latest local version 0.12.5; the installed copy is 0.11.0. A small local model plans and a larger one does the work, through Ollama or MLX. Paid cloud models, including an Amazon Ergo preset, are optional, off by default, and store no key.'
              }
            </p>{' '}
            <div className="d9e4ca1d">
              <a className="db6c5ccd" href="/work/novum/">
                {'Case study →'}
              </a>
            </div>
          </article>
          <article className="d1c14708">
            {' '}
            <img className="sc-thumb" src="/assets/mc-office-640.webp" width={640} height={372} loading="lazy" decoding="async" alt="Mission Control office with the activity panel" />
            <div className="d151ed18">
              <span className="d6c199f8">{'04'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Mission Control'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'A pixel-art office where each of my AI helpers sits at a desk and shows what it is really doing right now.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Electron, React 18, TypeScript and PixiJS 8. 161 tests passing.'}
            </p>{' '}
            <div className="d9e4ca1d">
              <a className="db6c5ccd" href="/work/mission-control/">
                {'Case study →'}
              </a>
            </div>
          </article>
          <article className="d1c14708">
            {' '}
            <img className="sc-thumb" src="/assets/pt-terminal-poster-640.webp" width={640} height={370} loading="lazy" decoding="async" alt="Recorded Surveyor run on a practice server" />
            <div className="d151ed18">
              <span className="d6c199f8">{'05'}</span>
              <span className="d9b3f61d">{'In progress'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'PenTesting'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'Checks my own apps for weak spots and writes up what it finds. It reports problems and never attacks anything. It has so far only been run against test servers on my computer.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Surveyor, a standard-library Python scanner with the scope check in code: exact host and port, GET/HEAD/OPTIONS only, rate limits, a stop file, and secret redaction before anything is saved. 105 tests, all against local fixture servers. A written charter is still a draft, and no real target has been tested.'
              }
            </p>{' '}
            <div className="d9e4ca1d">
              <a className="db6c5ccd" href="/work/pentesting/">
                {'Project page →'}
              </a>
            </div>
          </article>
          <article className="d1c14708">
            {' '}
            <img className="sc-thumb" src="/assets/quantum-lab-tutor-640.webp" width={640} height={440} loading="lazy" decoding="async" alt="Quantum lab: the Bell state lesson with the circuit, amplitudes and an optional local tutor" />
            <div className="d151ed18">
              <span className="d6c199f8">{'06'}</span>
              <span className="d96e6692">{'Live'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Quantum lab'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'An offline, in-browser quantum computing lab with 82 guided labs, from Bell states and Grover through stabilizer codes, MBQC and fault tolerance to 2026 frontiers.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'vanilla JS/HTML/CSS, a hand-written statevector simulator (up to 5 qubits) and a CHP stabilizer simulator, a single-HTML Node build, 763 Node tests and Playwright, a local Ollama tutor, Vercel.'}
            </p>{' '}
            <div className="d9e4ca1d">
              <a className="db6c5ccd" href="/work/quantum-lab/">
                {'Case study →'}
              </a>
              <a className="db6c5ccd" href="https://quantum-lab-phi.vercel.app">
                {'Open live →'}
              </a>
            </div>
          </article>
          <article className="d1c14708">
            {' '}
            <img className="sc-thumb" src="/assets/prompt-builder-640.webp" width={640} height={400} loading="lazy" decoding="async" alt="Prompt Builder screen" />
            <div className="d151ed18">
              <span className="d6c199f8">{'07'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Prompt Builder'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'Helps anyone write a clear request for an AI assistant by answering a few questions, from easy to hard.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'One HTML file with no dependencies, served on this site at /prompt-builder/. Rewrites the prompt for a chat assistant, a coding agent or an automated workflow.'
              }
            </p>{' '}
            <div className="d9e4ca1d">
              <a className="db6c5ccd" href="/prompt-builder/">
                {'Try it →'}
              </a>
            </div>
          </article>
        </div>{' '}
      </section>{' '}
      <section className="de911df3">
        {' '}
        <div className="dae8cb97">
          <h2 className="d95f82c3">{'AI tools and automation'}</h2>
          <p className="d3f1bf2f">{'Smaller tools that keep the bigger projects running.'}</p>
        </div>{' '}
        <div className="d7492db2">
                    <article className="d1c14708">
            {' '}
            <img className="sc-thumb" src="/assets/commute-compare-640.webp" width={640} height={405} loading="lazy" decoding="async" alt="Commute compare view: two recorded routes with times, distances, highway miles and toll estimates, and no street addresses" />
            <div className="d151ed18">
              <span className="d6c199f8">{'08'}</span>
              <span className="d96e6692">{'Live'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Commute'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'Commute is a way-home router for the DC / Northern Virginia area. I built it as an Electron, TypeScript and MapLibre app on self-hosted Valhalla and OpenStreetMap, with a slider that trades highways against side streets, toll estimates and a weather-aware risk view. The hosted demo is a static site on Vercel running recorded routes plus live National Weather Service data. It is built local-first, with privacy checks that block addresses and precise coordinates from shipping.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Electron, TypeScript, MapLibre GL, Valhalla, OpenStreetMap, Vercel.'}
            </p>{' '}
            <div className="d9e4ca1d">
              <a className="db6c5ccd" href="/work/commute/">
                {'Case study →'}
              </a>
              <a className="db6c5ccd" href="https://commute-dmv.vercel.app">
                {'Open demo →'}
              </a>
            </div>
          </article>
<article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'09'}</span>
              <span className="d9b3f61d">{'Prototype'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Swarm'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'A personal checker for a Mac that looks for signs of malware and risky settings, then shows alerts so a person can decide what to do. Nothing is deleted. It has been built and tested on a Linux machine and is not yet installed on my Mac.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Python collectors and 34 behaviour rules plus YARA, OSV and indicator feeds; an Electron menu-bar app with a health score, Trust/Ignore, and quarantine that only moves a file after a typed confirmation (and Touch ID on a Mac) into ~/trashclute, with Restore. The app is blocked from making network connections. 202 automated checks passing on the box prototype.'
              }
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'10'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Local Ops Router'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'Chooses which AI model on my computer should handle a job, and switches to a backup when one is unavailable.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Python standard library only, version 0.2. Read-only health checks and a fallback chain by role.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'11'}</span>
              <span className="d9b3f61d">{'In progress'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Automation'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'Scheduled helpers that each do one job, write a daily report and suggest their own improvements for me to approve.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Python. Each unit runs a plan, execute, report, review and propose loop. 66 tests passing.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'12'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Decompiler Desk'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'A workbench for looking inside software I own, or that is open source, to learn how it was built.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Mac app, version 2.4.0, MIT licence. Pure JavaScript parsers for Mach-O, ELF and PE, Capstone disassembly, a slice picker for universal Mac binaries, search and cross-references, a case-file export, and a local model whose every claim must point to an address. 139 tests plus 63 end-to-end checks.'
              }
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'13'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Radar'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'Watches the tools I depend on and tells me when a new version comes out.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Zero-dependency Python command-line tool. Read-only, no sign-in tokens.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'14'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Publish Kit'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'A checklist and scanner I run before making a project public, so nothing private slips out.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Python scanner for secrets, private file paths and large files, plus licence and README templates.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'15'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Strategy Graph'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'A clickable map of 42 strategies and how they relate to each other.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Single HTML page using vis-network, with JSON data and a Python validator.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'16'}</span>
              <span className="d9b3f61d">{'Prototype'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Datasets and Models Watch'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'A regular digest of new AI models and research papers.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Python standard library script reading the Hugging Face Hub and arXiv feeds.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'17'}</span>
              <span className="d9b3f61d">{'Prototype'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Teaching Factory'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'Turns a page of research notes into a lesson outline with a quiz.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Python standard library script.'}
            </p>{' '}
          </article>
        </div>{' '}
      </section>{' '}
      <section className="de911df3">
        {' '}
        <div className="dae8cb97">
          <h2 className="d95f82c3">{'Home and hardware'}</h2>
          <p className="d3f1bf2f">{'Projects that touch the physical world.'}</p>
        </div>{' '}
        <div className="d7492db2">
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'18'}</span>
              <span className="d9b3f61d">{'In progress'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Grid Down'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'An emergency helper for one household that works with no internet: maps, guides and answers to questions.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Node core with a plain HTML and JavaScript screen. A local model answers and each answer is checked against its source. 195 tests.'
              }
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'19'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Supply'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {"Keeps an eye on my Mac's storage and backups, and warns me before space runs out."}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Python standard library only, version 2.0. Read-only, works offline, with alerts and a dashboard.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'20'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Roku cleanup kit'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'Makes a Roku TV less cluttered and less nosy, with a clean launcher page on your phone.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Python standard library, one HTML launcher page and an optional DNS blocklist.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'21'}</span>
              <span className="d9b3f61d">{'In progress'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Dog Watchdog'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'A camera companion that learns to recognise what my husky is doing, such as sitting, and can reward it.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Python with a MobileNetV3-Small image classifier. Built on the Mac first, with a Raspberry Pi body planned.'
              }
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'22'}</span>
              <span className="da42bad8">{'Early stage'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Drone'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'Plans for a drone that follows a person. Everything is tested in simulation and nothing flies for real.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Simulation first, with designs, a parts list and training runs kept in one vault.'}
            </p>{' '}
          </article>
        </div>{' '}
      </section>{' '}
      <section className="de911df3">
        {' '}
        <div className="dae8cb97">
          <h2 className="d95f82c3">{'Health and gym'}</h2>
          <p className="d3f1bf2f">{'Built around my own training and the gym where I work.'}</p>
        </div>{' '}
        <div className="d7492db2">
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'23'}</span>
              <span className="d9b3f61d">{'In progress'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Health'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'A personal research tracker: click a part of the body and see related studies. For learning only, not medical advice.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Local-first app in Python and JavaScript with a Rust component, with unit tests on each part.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'24'}</span>
              <span className="d0cf506b">{'Paused'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Hype Check'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'Paste a health claim and get the real studies behind it, plus a plain verdict.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Searches PubMed, bioRxiv and Europe PMC.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'25'}</span>
              <span className="d0cf506b">{'Paused'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Iron Brief'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'A short weekday digest for the gym: new studies, equipment news and popular claims checked.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Python scripts that remove duplicates and run quality checks. At most eight items a day.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'26'}</span>
              <span className="d9b3f61d">{'In progress'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'DMV Iron Desk'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {"Floor maps and work orders for the gym's day-to-day operations."}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'2D desk view with floor maps and maintenance work orders.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'27'}</span>
              <span className="da42bad8">{'Early stage'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Gym Master Pro'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'A phone app idea for DMV Iron Gym: scan a code on a machine to see how to use it.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'iOS concept with QR lookup, machine cards and a 3D gym scene placeholder.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'28'}</span>
              <span className="da42bad8">{'Idea'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Gym App'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'Floor tools for gym staff.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'No code yet.'}
            </p>{' '}
          </article>
        </div>{' '}
      </section>{' '}
      <section className="de911df3">
        {' '}
        <div className="dae8cb97">
          <h2 className="d95f82c3">{'Games, sports and media'}</h2>
          <p className="d3f1bf2f">{'Things built for fun that still needed real engineering.'}</p>
        </div>{' '}
        <div className="d7492db2">
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'29'}</span>
              <span className="d96e6692">{'Live'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'6StarsWanted'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'An unofficial fan site that gathers news, a map and a timeline for an upcoming game, with a source on every line.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Public site on Vercel with its own domain.'}
            </p>{' '}
            <div className="d9e4ca1d">
              <a className="db6c5ccd" href="https://6starswanted.com">
                {'Open live →'}
              </a>
            </div>
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'30'}</span>
              <span className="d0cf506b">{'Paused'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'ashline'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'An original stealth-action game prototype with its own maps and code.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Rust with the Bevy engine. 286 tests.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'31'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Gamecast'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'Follow a live game as a 3D field view, with a calendar of every sports event.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Electron app, 2D-to-3D game view, sports calendar and calendar-file export, field-journal interface. About 810 automated checks.'
              }
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'32'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Anchor'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'A private reflection and learning app made as a gift for one person. Lessons are shown as ruled journal pages with sources on the page.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Local-first app built with Expo and Electron. TypeScript clean; lens tests and a 46-route gate passing, including crisis-check coverage. Educational only, not therapy.'
              }
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'33'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Human OS'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {
                'A private library of reflective lessons from philosophy and psychology that works offline, plus a Field Journal that can put two ways of living side by side.'
              }
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Offline lesson packs and a Field Journal screen. 57 tests passing on the current portfolio branch, with a separate review step before any change is merged.'
              }
            </p>{' '}
          </article>
        </div>{' '}
      </section>{' '}
      <section className="de911df3">
        {' '}
        <div className="dae8cb97">
          <h2 className="d95f82c3">{'Money'}</h2>
          <p className="d3f1bf2f">{'Practice only. No real money is involved.'}</p>
        </div>{' '}
        <div className="d7492db2">
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'34'}</span>
              <span className="d0cf506b">{'Not working yet'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Trading Desk'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'A practice desk for watching public prediction markets and keeping an honest score. Being rebuilt.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {
                'Electron app. Paper trading only, with live trading locked off. A companion market-making lab has 27 unit tests.'
              }
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'35'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Income Plan'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'A calculator for a personal budget plan.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Plain JavaScript functions with tests, so the sums can be re-checked offline.'}
            </p>{' '}
          </article>
        </div>{' '}
      </section>{' '}
      <section className="de911df3">
        {' '}
        <div className="dae8cb97">
          <h2 className="d95f82c3">{'Foundations'}</h2>
          <p className="d3f1bf2f">{'Classic pieces of software rebuilt from scratch to learn how they work.'}</p>
        </div>{' '}
        <div className="d7492db2">
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'36'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Bitácora'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'A small database that does not lose data if the power cuts out.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Python LSM key-value store with a CRC-checked write-ahead log and SSTables with sparse indexes.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'37'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Llave'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'My own version of a popular fast data store.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Redis-compatible server in Java: RESP2 over raw TCP with virtual-thread connections.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'38'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Puerta'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'A web server built with no frameworks.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'HTTP/1.1 from raw Java sockets, request parsing per RFC 9112, keep-alive.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'39'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Ruta'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'Finds the cheapest route through a network.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Go: weighted directed graphs, DFS, BFS, Dijkstra and a small query language.'}
            </p>{' '}
          </article>
          <article className="d1c14708">
            {' '}
            <div className="d151ed18">
              <span className="d6c199f8">{'40'}</span>
              <span className="d1bc1787">{'Working build'}</span>
            </div>{' '}
            <h3 className="d8ff625c">{'Coursework'}</h3>{' '}
            <p className="dd9d5489" style={{ display: v.dPlain }}>
              {'University work in Java, Python, C++ and SQL.'}
            </p>{' '}
            <p className="dd5526a4" style={{ display: v.dTech }}>
              <span className="d49274d6">{'Under the hood: '}</span>
              {'Includes graph search, a hash map with linear probing and a SQL database design.'}
            </p>{' '}
          </article>
        </div>{' '}
      </section>{' '}
      <section className="da06cdf1">
        {' '}
        <div className="daab7eb6">
          <h2 className="d171750f">{'Want the story behind one of these?'}</h2>
          <p className="d7b33e72">
            {'The featured projects have full case studies, and I am happy to walk through any other.'}
          </p>
        </div>{' '}
        <a className="d155711b" href="/#contact">
          {'Get in touch'}
        </a>{' '}
      </section>{' '}
    </main>
  );
}
