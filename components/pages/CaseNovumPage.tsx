import TechNotes from '@/components/TechNotes';
import RefreshSections from '@/components/pages/RefreshSections';
import CaseNovumPageInteractive from './CaseNovumPageInteractive';
import ResultFirst from '@/components/match/ResultFirst';

// Generated from design/CaseNovum.dc.html by the box-side converter. Copy is verbatim from the design.
export default function CaseNovumPage() {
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
          <p className="d2240b9e">{'Case study 03 · Local models · Working build'}</p>{' '}
          <h1 className="d4d47f1b">{'Novum'}</h1>{' '}
          <p className="d66c2335">
            {
              'A local-first Mac desk for working with AI models. A small model plans and a larger one does the work, both on my own machine, and cloud models are optional. Its coding harness works inside one folder you choose, runs your checks, and stops at a turn limit instead of looping.'
            }
          </p>{' '}
          <img
            src="/assets/novum-1400.webp"
            srcSet="/assets/novum-640.webp 640w, /assets/novum-1024.webp 1024w, /assets/novum-1400.webp 1400w"
            sizes="(max-width: 1200px) 100vw, 1136px"
            width={1400}
            height={900}
            decoding="async"
            fetchPriority="high"
            className="dd0c4f90"
            alt="Novum build screen with a task card, progress notes and a terminal panel"
          />{' '}
          <div className="df6137ef">
            {' '}
            <div className="d8a10a8f">
              <span className="d01402e7">{'My role'}</span>
              <span className="d7da4e82">
                {
                  'The Brain and Body idea of pairing a small model with a large one, the lesson-a-day coach, and the rule that it must work with no cloud credits'
                }
              </span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Built with'}</span>
              <span className="d7da4e82">{'Electron, TypeScript, Vite, with Ollama and MLX for local models'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Size'}</span>
              <span className="d7da4e82">{'About 150 source files'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Status'}</span>
              <span className="d7da4e82">{'Version 0.11 installed, 0.12 in development'}</span>
            </div>{' '}
          </div>{' '}
        </section>
        <ResultFirst name={'Novum'} />
{' '}
        <section className="d4106be3" id="tour">
          {' '}
          <CaseNovumPageInteractive />{' '}
        </section>{' '}
        <section className="d767a2c8">
          {' '}
          <h2 className="dc80d679">{'Why I built it'}</h2>{' '}
          <div className="de47b9af">
            {' '}
            <p className="d2a0ca83">
              {
                'Novum is a personal desk for working with AI models that run on my own Mac. Its centre is a coding harness: a small model plans and a larger one edits files inside one folder I choose, with a turn cap and a rewind for every step. The local 0.12 builds add a read-only Plan mode, a confined terminal and a beginner mode where I approve every change. Around it sit a task queue for helper bots that run on local models while the app is open, and screens for seeing how models work. I built it to break AI down into parts I could understand.'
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
              <h3 className="d9d605b2">{'Brain and Body'}</h3>
              <p className="df12c0b9">
                {
                  'A small model writes the short plan and a larger one does the heavy work. You choose local only, both, or cloud only, and a trace shows which model handled each step.'
                }
              </p>
            </div>
            <div className="df76cc97">
              <div className="d3086a55">
                {
                  'No screenshot yet. This screen shows data from my own machine, so a version with sample data is being prepared.'
                }
              </div>
            </div>
          </div>{' '}
          <div className="da44ecf0">
            <div className="df76cc97">
              <img
                src="/assets/nv-rewind-control-1400.webp"
                srcSet="/assets/nv-rewind-control-640.webp 640w, /assets/nv-rewind-control-1024.webp 1024w, /assets/nv-rewind-control-1400.webp 1400w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1400}
                height={900}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="Rewind control listing the files that will change, with confirm and cancel buttons"
              />
            </div>
            <div className="df4fd9c6">
              <p className="d2240b9e">{'02'}</p>
              <h3 className="d9d605b2">{'Rewind'}</h3>
              <p className="df12c0b9">
                {
                  'Every step is saved. Before restoring one, Novum lists the files that will change and waits for you to confirm.'
                }
              </p>
            </div>
          </div>{' '}
          <div className="dc287ea9">
            <div className="df4fd9c6">
              <p className="d2240b9e">{'03'}</p>
              <h3 className="d9d605b2">{'Progress notes'}</h3>
              <p className="df12c0b9">
                {
                  'The agent keeps written notes on the task, its decisions and what is still open, so a stopped run can be picked up again.'
                }
              </p>
            </div>
            <div className="df76cc97">
              <img
                src="/assets/nv-progress-notes-1400.webp"
                srcSet="/assets/nv-progress-notes-640.webp 640w, /assets/nv-progress-notes-1024.webp 1024w, /assets/nv-progress-notes-1400.webp 1400w"
                sizes="(max-width: 820px) 100vw, 800px"
                width={1400}
                height={900}
                decoding="async"
                loading="lazy"
                className="dd0c4f90"
                alt="Progress notes panel with the task, decisions, open issues and next action"
              />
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
                <h3 className="d77c7927">{'Your request'}</h3>
                <p className="d301560c">{'A task, plus the checks that prove it worked.'}</p>
              </div>
              <div className="de25392f" aria-hidden="true">
                {'→'}
              </div>
              <div className="d9d7e806">
                <h3 className="d77c7927">{'Brain'}</h3>
                <p className="d301560c">{'A small local model writes a short plan and picks the tools.'}</p>
              </div>
              <div className="de25392f" aria-hidden="true">
                {'→'}
              </div>
              <div className="d9d7e806">
                <h3 className="d77c7927">{'Body'}</h3>
                <p className="d301560c">{'A larger local model does the work inside one folder.'}</p>
              </div>
              <div className="de25392f" aria-hidden="true">
                {'→'}
              </div>
              <div className="d9d7e806">
                <h3 className="d77c7927">{'Checks, then you'}</h3>
                <p className="d301560c">
                  {'An edit that does not apply cleanly is refused. You approve the result or rewind to a saved step.'}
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
              <h3 className="d662ca57">{'Small models loop'}</h3>
              <p className="d3f1bf2f">
                {
                  'A local model can repeat itself indefinitely. A turn limit stops the run, and older context is compacted so the model keeps working inside a small memory.'
                }
              </p>
            </div>
            <div className="ded8e325">
              <h3 className="d662ca57">{'Edits that do not land'}</h3>
              <p className="d3f1bf2f">
                {
                  'Models often describe a change that does not match the file. Novum checks every edit against the real file and rejects the ones that do not fit.'
                }
              </p>
            </div>
            <div className="ded8e325">
              <h3 className="d662ca57">{'Staying in bounds'}</h3>
              <p className="d3f1bf2f">
                {'The agent can only touch the folder you chose. Anything outside it is refused.'}
              </p>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d767a2c8" id="demo">
          {' '}
          <div className="d2d0b1d3">
            <h2 className="d6d396ee">{'Evidence'}</h2>
            <ul className="d5d1b84b">
              <li className="d9784fbe">
                {'Eight verification suites with more than 700 checks pass on the 0.12 branch.'}
              </li>
              <li className="d9784fbe">{'A nightly run has the app test itself.'}</li>
              <li className="d9784fbe">
                {"A day's lesson and practice run entirely on my Mac, with no cloud credits."}
              </li>
            </ul>
          </div>{' '}
          <div className="d2d0b1d3">
            <h2 className="d6d396ee">{'What is not done'}</h2>
            <ul className="d5d1b84b">
              <li className="d9784fbe">{'Version 0.12 is not installed yet.'}</li>
              <li className="d9784fbe">{'There is no benchmark against a cloud model yet.'}</li>
              <li className="d9784fbe">{'The training screen explains fine-tuning but does not run it.'}</li>
              <li className="d9784fbe">{'The long-term direction is still being written down.'}</li>
            </ul>
          </div>{' '}
        </section>{' '}
        <RefreshSections slug="novum" label="Novum in numbers" />{' '}
        <TechNotes name="Novum" />{' '}
        <section className="d2432df0">
          <div className="d2535f62">
            {' '}
            <h2 className="d77c7927">{'How it was built'}</h2>{' '}
            <p className="daca5bf4">
              {
                'AI agents wrote most of the code under my direction, and every install waited for my approval. My part: the Brain and Body idea of pairing a small model with a large one, the lesson-a-day coach, and the rule that it must work with no cloud credits.'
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
          <a className="d535d683" href="/work/mission-control/">
            {'Next: Mission Control →'}
          </a>
        </div>
      </footer>{' '}
    </div>
  );
}
