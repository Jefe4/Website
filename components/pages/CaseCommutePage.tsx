export default function CaseCommutePage() {
  return (
    <div className="da4e2742 theme-root">
      <a className="skip-link" href="#main-content">
        {'Skip to content'}
      </a>{' '}
      <header className="d02cdccc">
        {' '}
        <a className="d753be35" href="/">
          {'Jeffrey Gomez'}
        </a>{' '}
        <nav className="d4624ff5" aria-label="Main">
          <a className="d7db103e" href="/#work">
            {'← All work'}
          </a>
          <a className="dabc4c9b" href="/#contact">
            {'Get in touch'}
          </a>
          <span className="sb-slot" />
        </nav>{' '}
      </header>{' '}
      <main id="main-content">
        {' '}
        <section className="d2178183">
          {' '}
          <p className="d2240b9e">{'Project 08 · Way home · Live on the web'}</p>{' '}
          <h1 className="d4d47f1b">{'Commute'}</h1>{' '}
          <p className="d66c2335">
            {'Commute is a way-home router for the DC / Northern Virginia area. I built it as an Electron, TypeScript and MapLibre app on self-hosted Valhalla and OpenStreetMap, with a slider that trades highways against side streets, toll estimates and a weather-aware risk view. The hosted demo is a static site on Vercel running recorded routes plus live National Weather Service data. It is built local-first, with privacy checks that block addresses and precise coordinates from shipping.'}
          </p>{' '}
          <div className="d15895b3">
            <a className="d2448b20" href="https://commute-dmv.vercel.app">
              {'Open the demo →'}
            </a>
          </div>{' '}
          <img
            src="/assets/commute-compare-1360.webp"
            srcSet="/assets/commute-compare-640.webp 640w, /assets/commute-compare-1024.webp 1024w, /assets/commute-compare-1360.webp 1360w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1360}
            height={860}
            decoding="async"
            fetchPriority="high"
            className="dd0c4f90"
            alt="Commute compare view: two recorded routes with times, distances, highway miles and toll estimates, and no street addresses"
          />{' '}
          <div className="df6137ef">
            {' '}
            <div className="d8a10a8f">
              <span className="d01402e7">{'My role'}</span>
              <span className="d7da4e82">
                {'The way-home idea, the highway-against-side-streets slider, and the rule that addresses and precise coordinates never leave the machine'}
              </span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Built with'}</span>
              <span className="d7da4e82">{'Electron, TypeScript, MapLibre GL, Valhalla, OpenStreetMap, Vercel.'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Status'}</span>
              <span className="d7da4e82">{'Live demo on the web, running recorded routes'}</span>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d767a2c8">
          {' '}
          <h2 className="dc80d679">{'What it looks like'}</h2>{' '}
          <img
            src="/assets/commute-weather-1360.webp"
            srcSet="/assets/commute-weather-640.webp 640w, /assets/commute-weather-1024.webp 1024w, /assets/commute-weather-1360.webp 1360w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1360}
            height={860}
            decoding="async"
            loading="lazy"
            className="dd0c4f90"
            alt="Commute weather and road-risk view, with a National Weather Service forecast and no precise coordinates"
          />{' '}
          <img
            src="/assets/commute-about-1360.webp"
            srcSet="/assets/commute-about-640.webp 640w, /assets/commute-about-1024.webp 1024w, /assets/commute-about-1360.webp 1360w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1360}
            height={860}
            decoding="async"
            loading="lazy"
            className="dd0c4f90"
            alt="About the Commute demo: recorded routes between public landmark stand-ins, not a live navigation system"
          />{' '}
        </section>{' '}
        <section className="d767a2c8">
          {' '}
          <h2 className="dc80d679">{'Why I built it'}</h2>{' '}
          <div className="de47b9af">
            {' '}
            <p className="d2a0ca83">
              {
                'I wanted a way-home planner for the roads I actually drive, that I could trust with a destination. The desktop app stays on my computer; the public demo uses recorded routes and public landmark stand-ins, so a visitor can see how it works without anyone\'s address appearing on the page.'
              }
            </p>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d767a2c8" id="demo">
          {' '}
          <div className="d2d0b1d3">
            <h2 className="d6d396ee">{'Evidence'}</h2>
            <ul className="d5d1b84b">
              <li className="d9784fbe">{'The hosted demo is at commute-dmv.vercel.app, running recorded routes plus live National Weather Service data.'}</li>
              <li className="d9784fbe">{'Privacy checks block addresses and precise coordinates from shipping. The demo labels start and end as public stand-ins (the Ashburn and Ballston-MU Metro station areas).'}</li>
            </ul>
          </div>{' '}
        </section>{' '}
        <section className="d2432df0">
          <div className="d2535f62">
            {' '}
            <h2 className="d77c7927">{'How it was built'}</h2>{' '}
            <p className="daca5bf4">
              {
                'AI agents wrote most of the code under my direction, and every install waited for my approval. My part: the way-home idea, the slider that trades highways against side streets, and the rule that addresses and precise coordinates never leave the machine.'
              }
            </p>{' '}
          </div>
        </section>{' '}
      </main>{' '}
      <footer className="dc34dde5">
        <div className="da55c15d">
          <a className="d535d683" href="/work/quantum-lab/">
            {'← Quantum lab'}
          </a>
          <a className="d535d683" href="/#work">
            {'Next: All work →'}
          </a>
        </div>
      </footer>{' '}
    </div>
  );
}
