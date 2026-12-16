// New home entry (handoff package "globe experience", 15 Dec 2026): an opening (résumé, terminal or boarding pass)
// recedes into a full-screen 3D globe; a slider re-reads the globe from Perspective (news) to Watchtower (security);
// the camera pulls back to the other projects; "Step inside the full site" wipes to the rest of the home page.
// Server component. The globe itself starts in GlobeBoot (client) and engine.ts (port of reference-prototype.html).
import { Instrument_Serif } from 'next/font/google';
import GlobeBoot from './GlobeBoot';
import { ResumeOpening, TerminalOpening, BoardingOpening } from './Openings';
import './globe-proto.css';
import './globe.css';

// Self-hosted at build time by next/font (no requests to Google Fonts at runtime). OFL.
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap', preload: false });

// Runs before the globe markup paints, so the layout and the opening are right from the first frame (no shift):
// - the globe only when WebGL works and the visitor has not asked to save data;
// - the opening at random on each visit (Jeffrey, 15 Dec 2026), or ?opening=terminal|pass|resume for testing.
//   Automated browsers (navigator.webdriver) get the résumé unless ?opening= is given, so tests and audits repeat.
// Without script, WebGL or with Save-Data, nothing is set and the page is the plain résumé alone.
const PICK =
  "try{var d=document.documentElement,q=/[?&]opening=(terminal|pass|resume)(?:&|$)/.exec(location.search),gl=null;" +
  "try{var c=document.createElement('canvas');gl=c.getContext('webgl2')||c.getContext('webgl');var x=gl&&gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()}catch(e){}" +
  "var sd=(navigator.connection&&navigator.connection.saveData)||(window.matchMedia&&matchMedia('(prefers-reduced-data: reduce)').matches);" +
  "if(gl&&!sd){var o=q?q[1]:navigator.webdriver?'resume':['resume','terminal','pass'][ Math.floor(Math.random()*3)];d.setAttribute('data-ge-opening',o==='pass'?'boarding':o);d.setAttribute('data-ge-js','')}}catch(e){}";

const NOSCRIPT_BAR = [
  'html:not([data-design=liquid]) .std-bar{display:flex!important;align-items:center;gap:32px;position:fixed;top:0;left:0;right:0;z-index:60;height:64px;padding:0 clamp(20px,5vw,72px);box-sizing:border-box;background-color:#0B1118;color:#E8EDF2;border-bottom:1px solid #263A4F}',
  'html:not([data-design=liquid]) .std-name{margin-right:auto;font:600 17px/1.2 var(--font-sans);letter-spacing:-.01em;color:#F4F6F8;text-decoration:none}',
  'html:not([data-design=liquid]) .std-links{display:flex;align-items:center;gap:28px}',
  'html:not([data-design=liquid]) .std-link{padding:10px 0;font:500 12px/1.2 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:#E8EDF2;text-decoration:none}',
  'html:not([data-design=liquid]) .std-menu-btn{padding:10px 16px;border:1px solid rgba(232,237,242,.55);background:transparent;color:#E8EDF2;font:500 12px/1.2 var(--font-mono);letter-spacing:.1em;text-transform:uppercase}',
  'html:not([data-design=liquid]) .std-panel{display:none}',
  'html:not([data-design=liquid]) .std-phone-only{display:none}',
  'html:not([data-design=liquid]) .theme-root header.ddf8e3cd{display:none!important}',
  'html:not([data-design=liquid]) .ge #ge-paperWrap{padding-top:76px}',
  '@media (max-width:899px){html:not([data-design=liquid]) .std-bar{height:56px;gap:16px}html:not([data-design=liquid]) .std-links{display:none}html:not([data-design=liquid]) .std-phone-only{display:block}}',
].join('');

export default function GlobeExperience() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PICK }} />
      {/* No JavaScript (16 Dec 2026): the Standard menu bar is only switched on by the head script (html[data-home]), so show it
          here instead, solid navy, and hide the older header that Standard normally replaces. */}
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: NOSCRIPT_BAR }} />
      </noscript>
      <section className={'ge ' + serif.variable} aria-label="Résumé and globe">
        <a className="ge-skip" href="#after-globe">Skip past the globe</a>
        <div id="ge-scroller">
          <div id="ge-stage">
            <div id="ge-bg" aria-hidden="true"><div className="blob b1"></div><div className="blob b2"></div><div className="grid"></div></div>
            <canvas id="ge-gl" aria-hidden="true"></canvas>
            <div id="ge-paperWrap">
              <ResumeOpening />
              <TerminalOpening />
              <BoardingOpening />
            </div>
            <div id="ge-cue" aria-hidden="true">SCROLL ↓</div>
            <div id="ge-glow" aria-hidden="true"></div>
            <div id="ge-iris" aria-hidden="true"></div>

            <div className="hud" id="ge-hPersp"><div className="panel">
              <div className="kicker">Lens 01 · Perspective</div>
              <div className="big">The world&apos;s <em>news</em>, as a place.</div>
              <p className="copy">Drag the globe. Every point is a story, placed where it happens; the lines join the places a story ties together.</p>
              <div className="feed" id="ge-pFeed"></div>
              <span className="tag" id="ge-tagP">Loading…</span>
            </div></div>

            <div className="hud" id="ge-hWatch"><div className="panel">
              <div className="kicker">Lens 02 · Watchtower</div>
              <div className="big">Same globe. <em>Different</em> question.</div>
              <p className="copy">Now it asks: what just became dangerous, and who is being hit?</p>
              <p className="copy" id="ge-wStats" style={{ marginTop: 10 }}></p>
              <p className="copy ge-note">Ransomware entries are unconfirmed claims reported by ransomware.live.</p>
              <div className="feed" id="ge-feed"></div>
              <span className="tag" id="ge-tagW">Loading…</span>
            </div></div>

            <div className="hud" id="ge-hProj"><div className="kicker">The rest of the work</div><div className="big" style={{ margin: '8px 0 0' }}>Everything orbits the <em>same idea</em>.</div></div>

            <div id="ge-lens">
              <div className="lab"><span id="ge-lP" style={{ color: 'var(--p)' }}>Perspective</span><span id="ge-lW" style={{ color: 'var(--w)', opacity: 0.45 }}>Watchtower</span></div>
              <input id="ge-slider" type="range" min="0" max="100" defaultValue="0" aria-label="Lens: Perspective to Watchtower" />
              <small id="ge-lensHint">Drag the slider — or just keep scrolling.</small>
            </div>

            <div id="ge-cta">
              <a id="ge-enter" href="#after-globe">Step inside the full site →</a>
              <small>Or open the <a href="/previous-home/">previous home page</a>.</small>
            </div>

            <nav id="ge-rail" aria-label="Globe stops"></nav>
            <div id="ge-pins" aria-hidden="true"></div>
            <div id="ge-cards" aria-hidden="true"></div>
          </div>
        </div>
      </section>
      <GlobeBoot />
    </>
  );
}
