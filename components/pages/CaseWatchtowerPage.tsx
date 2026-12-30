import TechNotes from '@/components/TechNotes';
import RefreshSections from '@/components/pages/RefreshSections';
import EvidenceStrip from '@/components/showcase/EvidenceStrip';
import ClipPlayer from '@/components/showcase/ClipPlayer';
import NumberedShot from '@/components/showcase/NumberedShot';
import HowItWorks from '@/components/showcase/HowItWorks';
import ContactSheet from '@/components/showcase/ContactSheet';
import { showcase } from '@/lib/showcase';
import ResultFirst from '@/components/match/ResultFirst';

const d = showcase.watchtower;

// Generated from design/CaseWatchtower.dc.html by the box-side converter. Copy is verbatim from the design.
export default function CaseWatchtowerPage() {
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
          <p className="d2240b9e">{'Case study 02 · Security monitoring · Live on the web'}</p>{' '}
          <h1 className="d4d47f1b">{'Watchtower'}</h1>{' '}
          <p className="d66c2335">
            {
              'A Mac dashboard that answers two questions fast: is something I depend on down, and is there a security issue that touches the software I run?'
            }
          </p>{' '}
          <div className="d15895b3">
            <a className="d2448b20" href="https://watchtower-web-rust.vercel.app">
              {'Open the live site →'}
            </a>
          </div>{' '}
          <img
            src="/assets/wt-status-1440.webp"
            srcSet="/assets/wt-status-640.webp 640w, /assets/wt-status-1024.webp 1024w, /assets/wt-status-1440.webp 1440w"
            sizes="(max-width: 1200px) 100vw, 1136px"
            width={1440}
            height={900}
            decoding="async"
            fetchPriority="high"
            className="dd0c4f90"
            alt="Watchtower status board showing which services are up and which have an outage"
          />{' '}
          <div className="df6137ef">
            {' '}
            <div className="d8a10a8f">
              <span className="d01402e7">{'My role'}</span>
              <span className="d7da4e82">
                {
                  'The two questions it answers, which sources count as official, and the rule that every item shows where it came from'
                }
              </span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Built with'}</span>
              <span className="d7da4e82">{'Electron, plain HTML and JavaScript, no runtime dependencies'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Size'}</span>
              <span className="d7da4e82">{'About 100 source files'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Status'}</span>
              <span className="d7da4e82">{'Pre-release of version 1.0, installed on my Mac'}</span>
            </div>{' '}
          </div>{' '}
        </section>
        <ResultFirst name={'Watchtower'} />
{' '}
        <EvidenceStrip data={d.evidence} label="Watchtower in numbers" />{' '}
        <section className="sc-section" id="run" aria-labelledby="run-h">
          <div className="sc-head">
            <h2 className="sc-h2" id="run-h">{d.run.heading}</h2>
            <p className="sc-sub">{d.run.sub}</p>
          </div>
          <ClipPlayer data={d.run} id="clips" />
          <p className="sc-note">{d.run.note}</p>
        </section>{' '}
        <section className="sc-section" id="read" aria-labelledby="read-h">
          <div className="sc-head">
            <h2 className="sc-h2" id="read-h">{d.points.heading}</h2>
          </div>
          <NumberedShot data={d.points} id="points" />
        </section>{' '}
        <section className="d767a2c8">
          {' '}
          <h2 className="dc80d679">{'Why I built it'}</h2>{' '}
          <div className="de47b9af">
            {' '}
            <p className="d2a0ca83">
              {
                'I wanted one dashboard that watches the security side of the internet and shows me whether there is a vulnerability I should know about. I think of it as a more refined take on tools like McAfee, built for the world of AI.'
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
              <h3 className="d9d605b2">{'Down Detector'}</h3>
              <p className="df12c0b9">
                {
                  'Probes each service directly every 60 seconds and compares the result with its usual speed and with its official status page. The status board above shows the outcome: one card per service, plus 28 internet backbone providers.'
                }
              </p>
            </div>
            <div className="df76cc97">
              <img
                src="/assets/wt-downdetector-1440.webp"
                srcSet="/assets/wt-downdetector-640.webp 640w, /assets/wt-downdetector-1024.webp 1024w, /assets/wt-downdetector-1440.webp 1440w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1440}
                height={900}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="Down Detector table of services with reachability, latency and uptime"
              />
            </div>
          </div>{' '}
          <div className="da44ecf0">
            <div className="df76cc97">
              <img
                src="/assets/wt-security-stats-1440.webp"
                srcSet="/assets/wt-security-stats-640.webp 640w, /assets/wt-security-stats-1024.webp 1024w, /assets/wt-security-stats-1440.webp 1440w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1440}
                height={900}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="Security screen with counts of critical and actively exploited vulnerabilities and a filtered list"
              />
            </div>
            <div className="df4fd9c6">
              <p className="d2240b9e">{'02'}</p>
              <h3 className="d9d605b2">{'Security feed'}</h3>
              <p className="df12c0b9">
                {
                  'Merges vulnerability reports from public sources, removes duplicates, and marks which ones are being actively exploited.'
                }
              </p>
            </div>
          </div>{' '}
          <div className="dc287ea9">
            <div className="df4fd9c6">
              <p className="d2240b9e">{'03'}</p>
              <h3 className="d9d605b2">{'Affects you'}</h3>
              <p className="df12c0b9">
                {
                  'Scans the dependency lists of my own projects and checks them against the advisory databases, so a vulnerability in something I run is flagged as mine.'
                }
              </p>
            </div>
            <div className="df76cc97">
              <img
                src="/assets/wt-my-setup-1440.webp"
                srcSet="/assets/wt-my-setup-640.webp 640w, /assets/wt-my-setup-1024.webp 1024w, /assets/wt-my-setup-1440.webp 1440w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1440}
                height={900}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="My setup screen listing sample projects and their dependencies (sample data)"
              />
            </div>
          </div>{' '}
          <div className="da44ecf0">
            <div className="df76cc97">
              <img
                src="/assets/wt-globe-1440.webp"
                srcSet="/assets/wt-globe-640.webp 640w, /assets/wt-globe-1024.webp 1024w, /assets/wt-globe-1440.webp 1440w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1440}
                height={900}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="Globe showing internet outages and incidents as coloured bubbles, with a list of layers"
              />
            </div>
            <div className="df4fd9c6">
              <p className="d2240b9e">{'04'}</p>
              <h3 className="d9d605b2">{'Globe'}</h3>
              <p className="df12c0b9">
                {
                  'A world view of internet outages, undersea cables, ransomware reports and routing incidents, with layers to switch on and off.'
                }
              </p>
            </div>
          </div>{' '}
        </section>{' '}
        <section className="dc6f5614">
          <div className="daeece69">
            {' '}
            <h2 className="daa5fbdd">{'How it works'}</h2>{' '}
            <HowItWorks
            id="how-wt"
            boxes={[
              { title: 'Sources', text: 'Official status pages, direct probes, and more than 30 public security sources. No API keys.', extra: d.how[0] },
              { title: 'Main process', text: 'All network and disk work happens here, on a five-minute poll.', extra: d.how[1] },
              { title: 'Local store', text: "One file in the app's own data folder. Nothing is sent anywhere.", extra: d.how[2] },
              { title: 'Sandboxed screens', text: 'The interface cannot reach the network or the disk on its own.', extra: d.how[3] },
            ]}
          />{' '}
          </div>
        </section>{' '}
        <section className="daeece69">
          {' '}
          <h2 className="daa5fbdd">{'The hard parts'}</h2>{' '}
          <div className="dea8f1bf">
            {' '}
            <div className="ded8e325">
              <h3 className="d662ca57">{'Is it them or me?'}</h3>
              <p className="d3f1bf2f">
                {
                  'A slow home network looks exactly like a service outage. Three neutral reference sites are checked alongside every probe, so my Wi-Fi is not blamed on GitHub.'
                }
              </p>
            </div>
            <div className="ded8e325">
              <h3 className="d662ca57">{'One vulnerability, eight feeds'}</h3>
              <p className="d3f1bf2f">
                {
                  'The same issue arrives from many sources under different names. Reports are merged by their official identifier, and each item lists where it was seen.'
                }
              </p>
            </div>
            <div className="ded8e325">
              <h3 className="d662ca57">{'Honest labels'}</h3>
              <p className="d3f1bf2f">
                {
                  'Advisory text and machine-written summaries are labelled differently, and a generated summary is never shown as the advisory.'
                }
              </p>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="sc-section" id="screens" aria-labelledby="screens-h">
          <div className="sc-head">
            <h2 className="sc-h2" id="screens-h">{d.sheet.heading}</h2>
            <p className="sc-sub">{d.sheet.sub}</p>
          </div>
          <ContactSheet data={d.sheet} id="sheet" />
        </section>{' '}
        <section className="d767a2c8" id="demo">
          {' '}
          <div className="d2d0b1d3">
            <h2 className="d6d396ee">{'Evidence'}</h2>
            <ul className="d5d1b84b">
              <li className="d9784fbe">{'One test command runs 20 self-tests, most of them offline.'}</li>
              <li className="d9784fbe">{'A smoke test launches the app unattended and checks that it renders.'}</li>
              <li className="d9784fbe">{'Each build is checked to confirm its security settings are locked in.'}</li>
              <li className="d9784fbe">
                {'The public site is live: anyone can check whether a service is down without signing in.'}
              </li>
            </ul>
          </div>{' '}
          <div className="d2d0b1d3">
            <h2 className="d6d396ee">{'What is not done'}</h2>
            <ul className="d5d1b84b">
              <li className="d9784fbe">{'Version 1.0 is not released yet.'}</li>
              <li className="d9784fbe">{'Launching the app twice opens a second copy.'}</li>
              <li className="d9784fbe">
                {'The sources still need an audit and an automatic check that each one is live.'}
              </li>
            </ul>
          </div>{' '}
        </section>{' '}
        <RefreshSections slug="watchtower" label="Watchtower in numbers" />{' '}
        <TechNotes name="Watchtower" />{' '}
        <section className="d2432df0">
          <div className="d2535f62">
            {' '}
            <h2 className="d77c7927">{'How it was built'}</h2>{' '}
            <p className="daca5bf4">
              {
                'AI agents wrote most of the code under my direction, and every install waited for my approval. My part: the two questions it answers, which sources count as official, and the rule that every item shows where it came from.'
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
          <a className="d535d683" href="/work/novum/">
            {'Next: Novum →'}
          </a>
        </div>
      </footer>{' '}
    </div>
  );
}
