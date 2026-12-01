import CaseMissionControlPageInteractive from './CaseMissionControlPageInteractive';

// Generated from design/CaseMissionControl.dc.html by the box-side converter. Copy is verbatim from the design.
export default function CaseMissionControlPage() {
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
        </nav>{' '}
      </header>{' '}
      <main id="main-content">
        {' '}
        <section className="d2178183">
          {' '}
          <p className="d2240b9e">{'Case study 04 · Agent orchestration · Working build'}</p>{' '}
          <h1 className="d4d47f1b">{'Mission Control'}</h1>{' '}
          <p className="d66c2335">
            {
              'A Mac app that shows my fleet of AI agents as a pixel-art studio office. Each agent sits at a desk and acts out its real status, and I can click one to ask or tell it something.'
            }
          </p>{' '}
          <div className="d15895b3">
            <span data-placeholder="true" className="d2448b20">
              {'[LIVE DEMO LINK]'}
            </span>
            <span data-placeholder="true" className="d1af1716">
              {'[CODE LINK]'}
            </span>
          </div>{' '}
          <img
            src="/assets/mission-control-cropped-1440.webp"
            srcSet="/assets/mission-control-cropped-640.webp 640w, /assets/mission-control-cropped-1024.webp 1024w, /assets/mission-control-cropped-1440.webp 1440w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1440}
            height={860}
            decoding="async"
            fetchPriority="high"
            className="dd0c4f90"
            alt="Mission Control showing the agent fleet as an isometric pixel-art office"
          />{' '}
          <div className="df6137ef">
            {' '}
            <div className="d8a10a8f">
              <span className="d01402e7">{'My role'}</span>
              <span className="d7da4e82">
                {'I wrote the rules the agents follow: the approval tiers, the chain of command and the usage limits'}
              </span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Built with'}</span>
              <span className="d7da4e82">{'Electron, React, TypeScript, PixiJS, Vite'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Size'}</span>
              <span className="d7da4e82">{'41 agents on the board, 161 automated tests'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Status'}</span>
              <span className="d7da4e82">{'Installed on my Mac'}</span>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d4106be3" id="tour">
          {' '}
          <CaseMissionControlPageInteractive />{' '}
        </section>{' '}
        <section className="d767a2c8">
          {' '}
          <h2 className="dc80d679">{'Why I built it'}</h2>{' '}
          <div className="de47b9af">
            {' '}
            <p className="d2a0ca83">
              {
                'With dozens of agents running, a status table stopped telling me anything. I wanted to see at a glance who is working, who is stuck and who is waiting on me, the way you would by walking through an office.'
              }
            </p>{' '}
            <p className="dcc901d2">{'[DRAFT: replace with your own reason in your own words]'}</p>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d53bbd2b">
          {' '}
          <h2 className="daa5fbdd">{'What it does'}</h2>{' '}
          <div className="dc287ea9">
            <div className="df4fd9c6">
              <p className="d2240b9e">{'01'}</p>
              <h3 className="d9d605b2">{'The office'}</h3>
              <p className="df12c0b9">
                {
                  'Six rooms, one desk per agent. Each status has its own animation: a working agent types, a blocked one shows a red mark, one waiting on me raises a hand, a paused one sleeps.'
                }
              </p>
            </div>
            <div className="df76cc97">
              <img
                src="/assets/mc-2d-1440.webp"
                srcSet="/assets/mc-2d-640.webp 640w, /assets/mc-2d-1024.webp 1024w, /assets/mc-2d-1440.webp 1440w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1440}
                height={860}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="Top-down view of the office with an activity panel listing recent messages and status changes"
              />
            </div>
          </div>{' '}
          <div className="da44ecf0">
            <div className="df76cc97">
              <img
                src="/assets/mc-chat-1440.webp"
                srcSet="/assets/mc-chat-640.webp 640w, /assets/mc-chat-1024.webp 1024w, /assets/mc-chat-1440.webp 1440w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1440}
                height={744}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="A chat dialogue open over the office, with a sample question and reply"
              />
            </div>
            <div className="df4fd9c6">
              <p className="d2240b9e">{'02'}</p>
              <h3 className="d9d605b2">{'Ask and tell'}</h3>
              <p className="df12c0b9">
                {
                  'Select an agent to open a dialogue and send it a question or an instruction, without leaving the office.'
                }
              </p>
            </div>
          </div>{' '}
          <div className="dc287ea9">
            <div className="df4fd9c6">
              <p className="d2240b9e">{'03'}</p>
              <h3 className="d9d605b2">{'Needs me'}</h3>
              <p className="df12c0b9">
                {
                  'One count of the agents that need a decision from me. The header, the chat list, the activity feed and the whiteboard all show the same number.'
                }
              </p>
            </div>
            <div className="df76cc97">
              <div className="d3086a55">{'[SCREENSHOT WITH SAMPLE DATA: the whiteboard filtered to "needs me"]'}</div>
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
                <h3 className="d77c7927">{'Status cards'}</h3>
                <p className="d301560c">
                  {'Each agent keeps a short text card: its task, status, blockers and next step.'}
                </p>
              </div>
              <div className="de25392f" aria-hidden="true">
                {'→'}
              </div>
              <div className="d9d7e806">
                <h3 className="d77c7927">{'Reader'}</h3>
                <p className="d301560c">{'Watches the folder of cards, read-only, and never writes to it.'}</p>
              </div>
              <div className="de25392f" aria-hidden="true">
                {'→'}
              </div>
              <div className="d9d7e806">
                <h3 className="d77c7927">{'Office'}</h3>
                <p className="d301560c">{'Draws every desk, room and animation in code. There are no image files.'}</p>
              </div>
              <div className="de25392f" aria-hidden="true">
                {'→'}
              </div>
              <div className="d9d7e806">
                <h3 className="d77c7927">{'Ask and tell'}</h3>
                <p className="d301560c">{'Sends your message out through one secured address.'}</p>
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
              <h3 className="d662ca57">{'Reading messy notes'}</h3>
              <p className="d3f1bf2f">
                {
                  'Forty agents write their status in slightly different ways. The reader accepts several layouts, and when it cannot classify a status it shows the raw text instead of guessing.'
                }
              </p>
            </div>
            <div className="ded8e325">
              <h3 className="d662ca57">{'One meaning for "needs me"'}</h3>
              <p className="d3f1bf2f">
                {
                  'Four screens once showed four different counts. They now share one rule, with a test that fails if they ever disagree.'
                }
              </p>
            </div>
            <div className="ded8e325">
              <h3 className="d662ca57">{'A secret that stays secret'}</h3>
              <p className="d3f1bf2f">
                {
                  'The sending key lives in the Mac keychain. It is never shown again, written to a file or passed to the screen.'
                }
              </p>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d767a2c8" id="demo">
          {' '}
          <div className="d2d0b1d3">
            <h2 className="d6d396ee">{'Evidence'}</h2>
            <ul className="d5d1b84b">
              <li className="d9784fbe">{'161 automated tests, including the reader run against real status cards.'}</li>
              <li className="d9784fbe">
                {
                  'A second AI reviewed the latest changes before they were merged. It found two problems, and both were fixed with tests.'
                }
              </li>
              <li className="d9784fbe">{'The type checker passes with no errors.'}</li>
              <li className="d9784fbe">
                {'All of my AI helpers, and what each one is doing, fit on a single screen.'}
              </li>
            </ul>
          </div>{' '}
          <div className="d2d0b1d3">
            <h2 className="d6d396ee">{'What is not done'}</h2>
            <ul className="d5d1b84b">
              <li className="d9784fbe">{'Labels and zoom levels are unfinished.'}</li>
              <li className="d9784fbe">{'Late-night entries can show the wrong date in winter.'}</li>
              <li className="d9784fbe">{'A demo mode with sample data is needed for public screenshots.'}</li>
              <li className="d9784fbe">{'Scripted office events are planned, not built.'}</li>
            </ul>
          </div>{' '}
        </section>{' '}
        <section className="d2432df0">
          <div className="d2535f62">
            {' '}
            <h2 className="d77c7927">{'How it was built'}</h2>{' '}
            <p className="daca5bf4">
              {
                'AI agents wrote most of the code, and I approved every merge and install. My part was the system the app displays: the rules each agent follows, who answers to whom, and what needs my approval.'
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
          <a className="d535d683" href="/work/pentesting/">
            {'Next: PenTesting →'}
          </a>
        </div>
      </footer>{' '}
    </div>
  );
}
