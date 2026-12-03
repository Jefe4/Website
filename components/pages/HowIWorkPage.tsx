// Generated from design/HowIWork.dc.html by the box-side converter. Copy is verbatim from the design.
export default function HowIWorkPage() {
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
        <div className="d4624ff5">
          <a className="d26f3a5b" href="/">
            {'← Home'}
          </a>
          <a className="d26f3a5b" href="/projects/">
            {'All projects'}
          </a>
          <a className="dabc4c9b" href="/#contact">
            {'Get in touch'}
          </a>
          <span className="sb-slot" />
        </div>{' '}
      </header>{' '}
      <main className="d304032c" id="main-content">
        {' '}
        <section className="d7356d29">
          {' '}
          <p className="d5bbe148">{'How I work with AI'}</p>{' '}
          <h1 className="d7b95a41">
            {'AI writes most of the code. '}
            <em className="d7adc4f6">{'I decide what ships.'}</em>
          </h1>{' '}
          <p className="ddc71920">
            {
              'Every project on this site was built with a team of AI helpers. This page shows the part that is mine: the rules they work under, who checks their work, and one real example of a review catching a bug before it was installed.'
            }
          </p>{' '}
        </section>{' '}
        <section className="decbfbf6">
          <div className="d620e22a">
            <p className="d2240b9e">{'Who does what'}</p>
            <h2 className="d70dd705">{'Three jobs, kept separate.'}</h2>
          </div>
          <div className="d8ec315d">
            <div className="df217256">
              <h3 className="d9b4fbcf">{'AI helpers build'}</h3>
              <p className="d3f1bf2f">
                {'They write the code, run the tests and report what they did, each inside one project.'}
              </p>
            </div>
            <div className="df217256">
              <h3 className="d9b4fbcf">{'A reviewer checks'}</h3>
              <p className="d3f1bf2f">
                {'A different AI reads the changes without having written them, and writes up what is wrong.'}
              </p>
            </div>
            <div className="df217256">
              <h3 className="d9b4fbcf">{'I decide'}</h3>
              <p className="d3f1bf2f">
                {'I set the goal and the design, choose what gets built, and give or withhold every approval.'}
              </p>
            </div>
          </div>
        </section>{' '}
        <section className="decbfbf6">
          <div className="d620e22a">
            <p className="d2240b9e">{'The rules'}</p>
            <h2 className="d70dd705">{'Six rules every helper works under.'}</h2>
          </div>
          <div className="d7492db2">
            <div className="df4e8da0">
              <span className="d4166927">{'RULE 01'}</span>
              <h3 className="d662ca57">{'One helper, one project'}</h3>
              <p className="d3f1bf2f">
                {
                  'Each AI helper owns a single project and stays out of the others, so there is always one clear owner for every change.'
                }
              </p>
            </div>
            <div className="df4e8da0">
              <span className="d4166927">{'RULE 02'}</span>
              <h3 className="d662ca57">{'Local branches only'}</h3>
              <p className="d3f1bf2f">
                {
                  'Helpers work on their own branches on my machines. Nothing is pushed, merged or installed without my word.'
                }
              </p>
            </div>
            <div className="df4e8da0">
              <span className="d4166927">{'RULE 03'}</span>
              <h3 className="d662ca57">{'A second pair of eyes'}</h3>
              <p className="d3f1bf2f">
                {'A separate reviewer that did not write the code reads every significant change before I approve it.'}
              </p>
            </div>
            <div className="df4e8da0">
              <span className="d4166927">{'RULE 04'}</span>
              <h3 className="d662ca57">{'Approvals name the commit'}</h3>
              <p className="d3f1bf2f">
                {
                  'When I approve an install, the approval names the exact version that was reviewed, so nothing unreviewed rides along.'
                }
              </p>
            </div>
            <div className="df4e8da0">
              <span className="d4166927">{'RULE 05'}</span>
              <h3 className="d662ca57">{'No real money, no posting as me'}</h3>
              <p className="d3f1bf2f">
                {'Trading projects are practice only. No helper spends money or posts anywhere under my name.'}
              </p>
            </div>
            <div className="df4e8da0">
              <span className="d4166927">{'RULE 06'}</span>
              <h3 className="d662ca57">{'Archive, never delete'}</h3>
              <p className="d3f1bf2f">
                {'Helpers show a plan before moving files, and old copies are archived instead of deleted.'}
              </p>
            </div>
          </div>
        </section>{' '}
        <section className="dfc082d2">
          {' '}
          <div className="db6c8ba7">
            <div className="d620e22a">
              <p className="d2240b9e">{'Approvals'}</p>
              <h2 className="d70dd705">{'The bigger the change, the closer it comes to me.'}</h2>
            </div>
          </div>{' '}
          <div className="dd0ec20d">
            <div className="d455ed55">
              <span className="d395cecf">{'Tier 1'}</span>
              <span className="d7a137ee">{'Small and reversible'}</span>
              <span className="daf4de2f">{'A wording fix, a new test, a tidy-up on a branch.'}</span>
              <span className="dd07a8b4">{'The helper may go ahead and report.'}</span>
            </div>
            <div className="d455ed55">
              <span className="d395cecf">{'Tier 2'}</span>
              <span className="d7a137ee">{'Merge, push or install'}</span>
              <span className="daf4de2f">{'Merging a branch, installing a new build.'}</span>
              <span className="dd07a8b4">{"Needs my approval in that project's own chat."}</span>
            </div>
            <div className="d455ed55">
              <span className="d395cecf">{'Tier 3'}</span>
              <span className="d7a137ee">{'Money, security or deleting data'}</span>
              <span className="daf4de2f">{'Spending, changing access, removing data.'}</span>
              <span className="dd07a8b4">{'Needs my own direct word, logged with date and time.'}</span>
            </div>
          </div>{' '}
        </section>{' '}
        <section className="dfc082d2">
          {' '}
          <div className="db6c8ba7">
            <div className="d620e22a">
              <p className="d2240b9e">{'One real example'}</p>
              <h2 className="d70dd705">{'A review that caught a bug before install.'}</h2>
            </div>
            <p className="d3f1bf2f">
              {
                'From Mission Control, November 2026. The codes under each step are the version identifiers, for readers who want to trace it.'
              }
            </p>
            <a className="d4bc5054" href="/work/mission-control/">
              {'Mission Control case study →'}
            </a>
          </div>{' '}
          <div className="dc3cc22d">
            <div className="d3df4725">
              <div className="de608c51">
                <span className="d5205d13">{'1'}</span>
                <span className="dd76bb88"></span>
              </div>
              <div className="d24980da">
                <h3 className="d315410e">{'Change proposed'}</h3>
                <p className="d7e37956">
                  {'The Mission Control helper finished a batch of work and asked to merge it.'}
                </p>
                <span className="d4166927">{'ff88733..48c4278'}</span>
              </div>
            </div>
            <div className="d3df4725">
              <div className="de608c51">
                <span className="d5205d13">{'2'}</span>
                <span className="dd76bb88"></span>
              </div>
              <div className="d24980da">
                <h3 className="d315410e">{'Independent review'}</h3>
                <p className="d7e37956">
                  {
                    'A separate reviewer read the changes and found two problems: a bug in how one screen grouped items, and a behaviour change with no test.'
                  }
                </p>
                <span className="d4166927">{'2 must-fix findings'}</span>
              </div>
            </div>
            <div className="d3df4725">
              <div className="de608c51">
                <span className="d5205d13">{'3'}</span>
                <span className="dd76bb88"></span>
              </div>
              <div className="d24980da">
                <h3 className="d315410e">{'Fixed and re-reviewed'}</h3>
                <p className="d7e37956">
                  {'The helper fixed both and added tests. The reviewer read the fixes again before anything moved.'}
                </p>
                <span className="d4166927">{'dbb71b9 · 89f2669'}</span>
              </div>
            </div>
            <div className="d3df4725">
              <div className="de608c51">
                <span className="d5205d13">{'4'}</span>
                <span className="dd76bb88"></span>
              </div>
              <div className="d24980da">
                <h3 className="d315410e">{'Approved, merged, installed'}</h3>
                <p className="d7e37956">
                  {'I approved the merge. The new build was installed with the test suite passing.'}
                </p>
                <span className="d4166927">{'53599fe · 161 automated tests'}</span>
              </div>
            </div>
            <div className="d3df4725">
              <div className="de608c51">
                <span className="d5205d13">{'5'}</span>
                <span className="dbfca77d"></span>
              </div>
              <div className="d24980da">
                <h3 className="d315410e">{'The rule got tighter'}</h3>
                <p className="d7e37956">
                  {
                    'One extra change had slipped in next to the reviewed ones. It was reviewed afterwards and was fine, and the rule changed: every approval now names the exact reviewed version.'
                  }
                </p>
                <span className="d4166927">{'918180a'}</span>
              </div>
            </div>
          </div>{' '}
        </section>{' '}
        <section className="d9025d65">
          {' '}
          <div className="d2d0b1d3">
            <h2 className="d3eacecf">{'Want to see this on a real task?'}</h2>
            <p className="d7b33e72">
              {'I am happy to walk through a change from request to approval, including what the reviewer said.'}
            </p>
          </div>{' '}
          <a className="d155711b" href="/#contact">
            {'Get in touch'}
          </a>{' '}
        </section>{' '}
      </main>{' '}
    </div>
  );
}
