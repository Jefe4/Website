import CasePerspectivePageInteractive from './CasePerspectivePageInteractive';
import RefreshSections from '@/components/pages/RefreshSections';
import ResultFirst from '@/components/match/ResultFirst';

// Generated from design/CasePerspective.dc.html by the box-side converter. Copy is verbatim from the design.
export default function CasePerspectivePage() {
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
          <p className="d2240b9e">{'Case study 01 · Data visualization · Live on the web'}</p>{' '}
          <h1 className="d4d47f1b">{'Perspective'}</h1>{' '}
          <p className="d66c2335">
            {
              'A Mac app for calm awareness of world events. It gathers stories from public sources, groups them into events, and shows what happened, where, and how much it matters.'
            }
          </p>{' '}
          <div className="d15895b3">
            <a className="d2448b20" href="https://perspective-web-azure.vercel.app">
              {'Open the live app →'}
            </a>
          </div>{' '}
          <img
            src="/assets/perspective-1600.webp"
            srcSet="/assets/perspective-640.webp 640w, /assets/perspective-1024.webp 1024w, /assets/perspective-1600.webp 1600w"
            sizes="(max-width: 1200px) 100vw, 1136px"
            width={1600}
            height={1000}
            decoding="async"
            fetchPriority="high"
            className="dd0c4f90"
            alt="Perspective globe view with story clusters over North America and Europe"
          />{' '}
          <div className="df6137ef">
            {' '}
            <div className="d8a10a8f">
              <span className="d01402e7">{'My role'}</span>
              <span className="d7da4e82">
                {
                  'The idea and the screens, which news sources to trust, and the rule that it needs no account and tracks nothing'
                }
              </span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Built with'}</span>
              <span className="d7da4e82">{'Electron, React, TypeScript, D3, Vite'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Size'}</span>
              <span className="d7da4e82">{'About 300 source files'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Status'}</span>
              <span className="d7da4e82">{'Installed and in use on my Mac'}</span>
            </div>{' '}
          </div>{' '}
        </section>
        <ResultFirst name={'Perspective'} />
{' '}
        <section className="d4106be3" id="tour">
          {' '}
          <CasePerspectivePageInteractive />{' '}
        </section>{' '}
        <section className="d767a2c8">
          {' '}
          <h2 className="dc80d679">{'Why I built it'}</h2>{' '}
          <div className="de47b9af">
            {' '}
            <p className="d2a0ca83">
              {
                'I built Perspective so that I, and anyone else, can know what is going on around the world. Everyone comes from a different background and culture, so the news a person sees should reflect that. I wanted a more refined and less biased way to follow the news and learn about events around the world.'
              }
            </p>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d53bbd2b">
          {' '}
          <h2 className="daa5fbdd">{'What it does'}</h2>{' '}
          <div className="dc287ea9">
            <div className="df4fd9c6">
              <p className="d2240b9e">{'01'}</p>
              <h3 className="d9d605b2">{'Daily Pass'}</h3>
              <p className="df12c0b9">
                {
                  'A short list of the stories that matter today, ranked by importance, with a slider to raise or lower the bar. Each event shows how many articles and sources are behind it.'
                }
              </p>
            </div>
            <div className="df76cc97">
              <img
                src="/assets/cs-pass-1600.webp"
                srcSet="/assets/cs-pass-640.webp 640w, /assets/cs-pass-1024.webp 1024w, /assets/cs-pass-1600.webp 1600w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1600}
                height={1000}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="Daily Pass screen with a top story and a list of 14 articles from 12 sources for one event"
              />
            </div>
          </div>{' '}
          <div className="da44ecf0">
            <div className="df76cc97">
              <img
                src="/assets/cs-local-1600.webp"
                srcSet="/assets/cs-local-640.webp 640w, /assets/cs-local-1024.webp 1024w, /assets/cs-local-1600.webp 1600w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1600}
                height={1000}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="Globe view zoomed to the Washington, D.C. region with story pins"
              />
            </div>
            <div className="df4fd9c6">
              <p className="d2240b9e">{'02'}</p>
              <h3 className="d9d605b2">{'Globe'}</h3>
              <p className="df12c0b9">
                {
                  'Stories pinned where they happened, at world, region and local scale. Selecting a cluster flies to it.'
                }
              </p>
            </div>
          </div>{' '}
          <div className="dc287ea9">
            <div className="df4fd9c6">
              <p className="d2240b9e">{'03'}</p>
              <h3 className="d9d605b2">{'Markets'}</h3>
              <p className="df12c0b9">
                {'A quote board, a chart, an economic calendar and the headlines linked to each symbol.'}
              </p>
            </div>
            <div className="df76cc97">
              <img
                src="/assets/cs-markets-1600.webp"
                srcSet="/assets/cs-markets-640.webp 640w, /assets/cs-markets-1024.webp 1024w, /assets/cs-markets-1600.webp 1600w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1600}
                height={1000}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="Markets screen with a quote board, a price chart and an economic calendar"
              />
            </div>
          </div>{' '}
          <div className="da44ecf0">
            <div className="df76cc97">
              <img
                src="/assets/cs-ai-1600.webp"
                srcSet="/assets/cs-ai-640.webp 640w, /assets/cs-ai-1024.webp 1024w, /assets/cs-ai-1600.webp 1600w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1600}
                height={1000}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="Graph of AI labs, topics and papers connected by lines"
              />
            </div>
            <div className="df4fd9c6">
              <p className="d2240b9e">{'04'}</p>
              <h3 className="d9d605b2">{'AI discoveries'}</h3>
              <p className="df12c0b9">
                {'A graph of labs, topics and papers from AI news, so related work is visible at a glance.'}
              </p>
            </div>
          </div>{' '}
        </section>{' '}
        <section className="dc6f5614">
          <div className="daeece69">
            {' '}
            <h2 className="daa5fbdd">{'How it works'}</h2>{' '}
            <div className="d350bba4">
              {' '}
              <div className="d9d7e806">
                <h3 className="d77c7927">{'Sources'}</h3>
                <p className="d301560c">
                  {'Public feeds: GDELT, curated news feeds, ReliefWeb, USGS earthquakes and NASA natural events.'}
                </p>
              </div>
              <div className="de25392f" aria-hidden="true">
                {'→'}
              </div>
              <div className="d9d7e806">
                <h3 className="d77c7927">{'Adapters'}</h3>
                <p className="d301560c">
                  {
                    'One per source. Requests go through the desktop process, so browser restrictions do not leave the app empty.'
                  }
                </p>
              </div>
              <div className="de25392f" aria-hidden="true">
                {'→'}
              </div>
              <div className="d9d7e806">
                <h3 className="d77c7927">{'Models'}</h3>
                <p className="d301560c">
                  {"Plain functions that group articles into events, score them and pick the day's list."}
                </p>
              </div>
              <div className="de25392f" aria-hidden="true">
                {'→'}
              </div>
              <div className="d9d7e806">
                <h3 className="d77c7927">{'Screens'}</h3>
                <p className="d301560c">
                  {'Daily Pass, Globe, Heat, Markets, AI and Crisis, all reading the same store.'}
                </p>
              </div>{' '}
            </div>{' '}
          </div>
        </section>{' '}
        <section className="daeece69">
          {' '}
          <h2 className="daa5fbdd">{'The hard parts'}</h2>{' '}
          <div className="dea8f1bf">
            {' '}
            <div className="ded8e325">
              <h3 className="d662ca57">{'One event, many articles'}</h3>
              <p className="d3f1bf2f">
                {
                  'Twelve outlets report the same strike in different words. Grouping them without merging two different events took several rounds of fixes.'
                }
              </p>
            </div>
            <div className="ded8e325">
              <h3 className="d662ca57">{'Ranking without hype'}</h3>
              <p className="d3f1bf2f">
                {
                  'Each story gets a score from how widely it is covered and whether coverage is suddenly spiking. A calm day and a crisis day should both produce about ten stories.'
                }
              </p>
            </div>
            <div className="ded8e325">
              <h3 className="d662ca57">{'Summaries that cannot invent'}</h3>
              <p className="d3f1bf2f">
                {
                  'Briefs are built by selecting sentences from the sources, each with a citation. No language model writes them, so nothing is made up.'
                }
              </p>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <RefreshSections slug="perspective" label="Perspective in numbers" />{' '}
        <section className="d767a2c8" id="demo">
          {' '}
          <div className="d2d0b1d3">
            {' '}
            <h2 className="d6d396ee">{'Evidence'}</h2>{' '}
            <ul className="d5d1b84b">
              {' '}
              <li className="d9784fbe">
                {'One release command runs every check and prints pass or fail for each step.'}
              </li>
              <li className="d9784fbe">{'Accessibility is checked with an automated audit.'}</li>
              <li className="d9784fbe">
                {"The web version is live: anyone can open today's news on a globe without signing up."}
              </li>{' '}
            </ul>{' '}
          </div>{' '}
          <div className="d2d0b1d3">
            {' '}
            <h2 className="d6d396ee">{'What is not done'}</h2>{' '}
            <ul className="d5d1b84b">
              {' '}
              <li className="d9784fbe">{'The newest build installed on my Mac is from 12 November. The general edition from 17 November is built and tested but not installed.'}</li>
              <li className="d9784fbe">{'The wildfire source is a stub, and the X feed is switched off.'}</li>
              <li className="d9784fbe">{'A browser demo on sample data is planned.'}</li>{' '}
            </ul>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d2432df0">
          <div className="d2535f62">
            {' '}
            <h2 className="d77c7927">{'How it was built'}</h2>{' '}
            <p className="daca5bf4">
              {
                'AI agents wrote most of the code under my direction, and every install waited for my approval. My part: the idea and the screens, which news sources to trust, and the rule that it needs no account and tracks nothing.'
              }
            </p>{' '}
          </div>
        </section>{' '}
      </main>{' '}
      <footer className="dc34dde5">
        <div className="da55c15d">
          <a className="d535d683" href="/#work">
            {'← All work'}
          </a>
          <a className="d535d683" href="/work/watchtower/">
            {'Next: Watchtower →'}
          </a>
        </div>
      </footer>{' '}
    </div>
  );
}
