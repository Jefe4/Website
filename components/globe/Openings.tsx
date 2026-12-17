// The three openings that recede into the globe (handoff package, 15 Dec 2026). All three are in the page; CSS shows the
// one the inline script picked (html[data-ge-opening]). Without script or WebGL only the plain résumé shows.
// The résumé is the real one (data/resume/resume.html, word for word; 17 Dec 2026 Google DCT III version).
// "Selected Projects" is the opening's own block of project links, not part of the résumé.
// The Terminal and Boarding pass wording is the prototype's and is DRAFT, waiting for Jeffrey's approval.
// Project links: with the globe they fly to that stop (data-go); without it they open the case study.

const PDF = '/Jeffrey-Gomez-resume.pdf';

export function ResumeOpening() {
  return (
    <div className="ge-paper" data-opening="resume" id="ge-paper">
      <h1>Jeffrey Gomez</h1>
      <div className="contact">
        {'Arlington, Virginia | '}
        <a href="mailto:jeffgomez4010@gmail.com">jeffgomez4010@gmail.com</a>
        {' | '}
        <a className="ge-pdf" href={PDF}>Download résumé (PDF)</a>
      </div>

      <h2>Summary</h2>
      <p>Datacenter Technician with Akkodis on a Google data center assignment in Leesburg, Virginia, since September 2025. Hands-on with server component replacement, ticket-driven troubleshooting, equipment deployment and decommissioning, secure media handling and preventative maintenance, working non-standard shifts. Computer Science student at Frostburg State University, building hardware, networking and security projects.</p>

      <h2>Skills</h2>
      <ul>
        <li><b>Data center:</b> Server component replacement; troubleshooting from tickets and site procedures; equipment deployment and testing; decommissioning; preventative maintenance; rack assembly; ethernet and fiber optic cabling</li>
        <li><b>Data security:</b> Handling drives and media under data security rules; download checks (approved sources, checksum and signature checks); secret scanning; security testing</li>
        <li><b>Hardware and embedded:</b> Printed circuit board (PCB) layout design; ESP32 firmware (C++)</li>
        <li><b>Networking:</b> Ethernet and fiber optic cabling; DNS; TCP (coursework)</li>
        <li><b>Monitoring:</b> Equipment usage and maintenance schedules; disk, snapshot and backup tracking; service status feeds</li>
        <li><b>Tools and languages:</b> Python, C++, Java, SQL, Excel. Spoken: English, Spanish</li>
      </ul>

      <h2>Experience</h2>
      <div className="row"><span><b>Akkodis (On Google Assignment)</b> — <i>Datacenter Technician</i></span><span>Leesburg, Virginia · <i>Sep 2025 - Present</i></span></div>
      <ul>
        <li>Perform component-level replacement of server parts, following site repair procedures.</li>
        <li>Troubleshoot equipment issues from tickets by following site procedures.</li>
        <li>Install and test equipment during deployments.</li>
        <li>Handle drives and other media under site data security rules.</li>
        <li>Decommission and disassemble end-of-life equipment, and perform preventative maintenance.</li>
        <li>Provide support for ongoing operations by assembling, disassembling, populating, and depopulating equipment racks.</li>
        <li>Work collaboratively within a large, coordinated team or other domains to transfer tools, parts, and heavy materials (up to 50 lbs), executing frequent oral and written instructions.</li>
        <li>Install and run ethernet and fiber optic cabling while maintaining stringent cleanliness and organizational standards in the working environment.</li>
        <li>Work non-standard shifts as operations require.</li>
      </ul>
      <div className="row"><span><b>DMV Iron Gym</b> — <i>Team Member and Systems Administrator</i></span><span>Falls Church, Virginia · <i>Jul 2024 - Present</i></span></div>
      <ul>
        <li>Maintain and update member databases using Excel and gym management software.</li>
        <li>Utilize software tools to monitor equipment usage and maintenance schedules, optimizing resource allocation.</li>
        <li>Assist members with account setup, payment processing, and troubleshooting.</li>
      </ul>
      <div className="row"><span><b>Westat</b> — <i>Technical Data Entry Clerk</i></span><span>Rockville, Maryland · <i>Jun 2023 - Oct 2023</i></span></div>
      <ul>
        <li>Formatted data, verified accuracy, and troubleshot technical problems across text, numbers, and image formats.</li>
      </ul>

      <h2>Projects</h2>
      <p><b>Hardware and networking projects</b></p>
      <ul>
        <li>Dog Watchdog: wrote ESP32 dispenser firmware in C++ with a safety state machine, and designed a circuit-board layout for the dispenser.</li>
        <li>Roku cleanup kit and Supply: a Python tool that checks over the network whether a TV is reachable and checks DNS blocklists, and a read-only Python tool that tracks disk space, snapshots and backups and alerts before space runs out.</li>
        <li>AI Hardware &amp; Spatial Mapping Systems: designing custom printed circuit board (PCB) layouts for automated devices.</li>
        <li>Coursework: C++ multi-client TCP chat, and a MySQL database schema.</li>
      </ul>
      <p><b>Surveyor</b>, security testing tool (working build)</p>
      <ul>
        <li>Built a security testing tool in plain Python with no outside libraries to check software I own. It finds and reports problems and never exploits anything.</li>
        <li>Checks downloads before anything gets installed: approved sources only, checksum and signature checks, and archives inspected without running them. 239 automated tests.</li>
      </ul>

      <h2>Selected Projects</h2>
      <ul>
        <li><b><a href="/work/perspective/" data-go="0.20">Perspective</a></b> — spatial intelligence platform that plots world news on an interactive 3D globe.</li>
        <li><b><a href="/work/watchtower/" data-go="0.66">Watchtower</a></b> — monitors newly published security vulnerabilities and matches them against my own systems.</li>
        <li><b><a href="/work/novum/" data-go="0.93">Novium</a></b> — adaptable AI harness. <b><a href="/work/commute/" data-go="0.93">Commute</a></b> — way-home route planner. <b><a href="/work/drone/" data-go="0.93">Drone</a></b> — autonomous drone, simulation first.</li>
      </ul>

      <h2>Education</h2>
      <div className="row"><span><b>Frostburg State University</b> — <i>Computer Science</i></span><span>Frostburg, Maryland · <i>Graduation Date: Jun 2027</i></span></div>
      <div className="row"><span><b>Rockville High School</b> — <i>Diploma</i></span><span>Rockville, Maryland · <i>Graduation Date: Jun 2019</i></span></div>
    </div>
  );
}

const P = <span className="pr">{'jefe@dmv ~ % '}</span>;

export function TerminalOpening() {
  return (
    <div className="ge-paper terminal" data-opening="terminal">
      <div className="tb" aria-hidden="true"><i></i><i></i><i></i><span>jefe — zsh — 80×24</span></div>
      <div className="tc">
        <p className="ln">{P}<span className="cmd" data-t="whoami">whoami</span></p>
        <p className="ln o">Jeffrey Gomez — software &amp; embedded systems engineer</p>
        <p className="ln">{P}<span className="cmd" data-t="cat about.txt">cat about.txt</span></p>
        <p className="ln o">Computer science degree · embedded-systems background<br />Builds software and embedded systems, from desktop apps to data-rich visualizations.<br />Washington, D.C. metro · hybrid · available in a few weeks</p>
        <p className="ln">{P}<span className="cmd" data-t="ls projects/">ls projects/</span></p>
        <p className="ln o ls">
          <a href="/work/perspective/" data-go="0.20">perspective/</a>
          <a href="/work/watchtower/" data-go="0.66">watchtower/</a>
          <a href="/work/novum/" data-go="0.93">novium/</a>
          <a href="/work/commute/" data-go="0.93">commute/</a>
          <a href="/work/drone/" data-go="0.93">drone/</a>
        </p>
        <p className="ln">{P}<span className="cmd" data-t="./launch --globe">./launch --globe</span><span className="caret" aria-hidden="true"></span></p>
        <p className="ln hint">↑ click a project, or just scroll</p>
        <p className="ge-pdf-line"><a className="ge-pdf" href={PDF}>Download résumé (PDF)</a></p>
      </div>
    </div>
  );
}

export function BoardingOpening() {
  return (
    <div className="ge-paper boarding" data-opening="boarding">
      <div className="bm">
        <div className="bh"><b>Jefe Air</b><span>BOARDING PASS</span></div>
        <div className="grid">
          <div className="wide"><small>PASSENGER</small><h2>JEFE</h2><div>Software &amp; embedded systems engineer</div></div>
          <div><small>FROM</small><b>ROCKVILLE · ARLINGTON</b></div>
          <div><small>TO</small><b>WHEREVER THE WORK IS</b></div>
          <div><small>CLASS</small><b>HYBRID</b></div>
          <div><small>DEPARTS</small><b>IN A FEW WEEKS</b></div>
          <div><small>FIRST GATE</small><a href="/work/perspective/" data-go="0.20"><b>PERSPECTIVE</b></a></div>
          <div><small>NEXT GATE</small><a href="/work/watchtower/" data-go="0.66"><b>WATCHTOWER</b></a></div>
          <div className="wide"><small>CONNECTING FLIGHTS</small><a href="/work/novum/" data-go="0.93">Novium</a> · <a href="/work/commute/" data-go="0.93">Commute</a> · <a href="/work/drone/" data-go="0.93">Drone</a></div>
        </div>
      </div>
      <div className="stub">
        <div><small>BAGGAGE</small><b>3D globe, live data</b></div>
        <div className="bar" aria-hidden="true"></div>
        <a className="ge-pdf" href={PDF}>Download résumé (PDF)</a>
        <a className="go" href="/work/perspective/" data-go="0.20">BOARD →</a>
      </div>
    </div>
  );
}
