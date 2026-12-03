import ControlRoomPageInteractive from './ControlRoomPageInteractive';
import ViewSwitcher from '@/components/ViewSwitcher';

// Generated from design/Play.dc.html by the box-side converter. Copy is verbatim from the design.
export default function ControlRoomPage() {
  return (
    <div className="d290e050 room">
      <a className="skip-link" href="#main-content">
        {'Skip to content'}
      </a>{' '}
      <header className="d3246e05">
        {' '}
        <a className="db5a8791" href="/">
          {'Jeffrey Gomez'}
        </a>{' '}
        <span className="sb-slot sb-push" />
        <ViewSwitcher current="control-room" variant="room" />{' '}
      </header>{' '}
      <main className="d191b40f" id="main-content">
        {' '}
        <section className="dcbf5d5c">
          {' '}
          <div className="d7971616">
            {' '}
            <p className="d4f4415c">
              <span className="da02ce09" aria-hidden="true"></span>
              {'DATACENTER TECHNICIAN BY DAY · BUILDER AT NIGHT'}
            </p>{' '}
            <h1 className="d6a128c6">
              {'40 projects in one rack. '}
              <em className="d5a8d8fc">{'Every light tells the truth.'}</em>
            </h1>{' '}
            <p className="da0acc9d">
              {
                'I spend my working days keeping real server racks running, so I laid my own projects out the same way. Green is live, blue works, amber is in progress, and a hollow light is not built or is switched off. Pull out any unit to see what it does.'
              }
            </p>{' '}
          </div>{' '}
          <div className="d5aad1c4">
            {' '}
            <p className="d1c7971f">{'RACK STATUS'}</p>{' '}
            <div className="df265ed3">
              <span className="da0550a0" aria-hidden="true"></span>
              <span className="d634a28b">{'Live on the web'}</span>
              <span className="d67130d4">{'05'}</span>
            </div>{' '}
            <div className="df265ed3">
              <span className="d3dbd9f1" aria-hidden="true"></span>
              <span className="d634a28b">{'Working build'}</span>
              <span className="d67130d4">{'19'}</span>
            </div>{' '}
            <div className="df265ed3">
              <span className="d53fd7c2" aria-hidden="true"></span>
              <span className="d634a28b">{'In progress or prototype'}</span>
              <span className="d67130d4">{'09'}</span>
            </div>{' '}
            <div className="df265ed3">
              <span className="db6e5fd6" aria-hidden="true"></span>
              <span className="d634a28b">{'Early stage or idea'}</span>
              <span className="d67130d4">{'03'}</span>
            </div>{' '}
            <div className="df265ed3">
              <span className="dead369a" aria-hidden="true"></span>
              <span className="d634a28b">{'Paused or being rebuilt'}</span>
              <span className="d67130d4">{'04'}</span>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <ControlRoomPageInteractive />{' '}
        <section className="d686fd5f">
          {' '}
          <div className="d51996da">
            <p className="d1c7971f">{'PRE-FLIGHT CHECKS'}</p>
            <h2 className="d1701751">{'How a unit earns its light.'}</h2>
            <a className="d0a3f656" href="/how-i-work/">
              {'How I work with AI →'}
            </a>
          </div>{' '}
          <div className="d9254131">
            <div className="de0cfcd7">
              <span className="d24b8140" aria-hidden="true">
                {'[ ok ]'}
              </span>
              <div className="dbc0172c">
                <h3 className="d2e7060f">{'A problem first'}</h3>
                <p className="dad30497">
                  {
                    'Every project starts from something I needed: news without noise, knowing what is down, AI that runs on my own machine.'
                  }
                </p>
              </div>
            </div>
            <div className="de0cfcd7">
              <span className="d24b8140" aria-hidden="true">
                {'[ ok ]'}
              </span>
              <div className="dbc0172c">
                <h3 className="d2e7060f">{'One AI helper per project'}</h3>
                <p className="dad30497">
                  {
                    'I direct a fleet of AI helpers. I set the goal, the rules and the design, and each helper stays in its own lane.'
                  }
                </p>
              </div>
            </div>
            <div className="de0cfcd7">
              <span className="d24b8140" aria-hidden="true">
                {'[ ok ]'}
              </span>
              <div className="dbc0172c">
                <h3 className="d2e7060f">{'Checked before it counts'}</h3>
                <p className="dad30497">
                  {'Tests, a second reviewer and my own approval come before anything is merged or installed.'}
                </p>
              </div>
            </div>
            <div className="de0cfcd7">
              <span className="d24b8140" aria-hidden="true">
                {'[ ok ]'}
              </span>
              <div className="dbc0172c">
                <h3 className="d2e7060f">{'Labelled honestly'}</h3>
                <p className="dad30497">
                  {'Every unit in the rack says how far along it is. Unfinished work is shown as unfinished.'}
                </p>
              </div>
            </div>
          </div>{' '}
        </section>{' '}
        <section className="d940c2fc">
          {' '}
          <div className="d2d0b1d3">
            <h2 className="d6fd557d">{'Need someone who keeps the lights honest?'}</h2>
            <p className="dcbf23a9">
              {'Open to roles in AI and software engineering, infrastructure and hardware. Arlington, Virginia.'}
            </p>
          </div>{' '}
          <a className="db58587d" href="/#contact">
            {'Get in touch →'}
          </a>{' '}
        </section>{' '}
      </main>{' '}
    </div>
  );
}
