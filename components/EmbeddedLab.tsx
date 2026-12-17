// Board Lab, embedded projects and home lab section (17 Dec 2026), directly after Experience and its skills dashboard.
// Built from Engineering's section mockup (portfolio-assets/board-lab-homelab). Server component, no script.
// Every class carries the emb- prefix so nothing here touches the site's own classes. Colours come from the site's
// theme tokens (app/tokens.css), so the section follows the site's light/dark handling and the Home theme toggle.
// Copy approved by Jeffrey on 2026-12-17 (14:05 ET, Resume chat).
const A = '/assets/embedded/';
const set = (base: string, widths: number[]) => widths.map((w) => A + base + '-' + w + '.webp ' + w + 'w').join(', ');
const SHOTS = [640, 1024, 1600, 2400];
const DIAGRAM = [800, 1200, 1600, 2400, 3200];

export default function EmbeddedLab() {
  return (
    <section className="emb" id="embedded" aria-labelledby="emb-title">
      <div className="emb-wrap">
        <div className="emb-head">
          <div>
            <p className="emb-eyebrow">Embedded work · Board Lab</p>
            <h2 id="emb-title">Learning the hardware first, then building on it.</h2>
            <p className="emb-lede">Board Lab is my offline 3D workbench for electronics. I use it to plan and practise my current embedded project: a husky watchdog that runs on my Mac and links to an ESP32 treat dispenser.</p>
          </div>
          <ul className="emb-facts" aria-label="Board Lab at a glance">
            <li><b>7</b><span>project tracks</span></li>
            <li><b>27</b><span>guided lessons</span></li>
            <li><b>1.4</b><span>macOS app version</span></li>
          </ul>
        </div>

        <div className="emb-shots">
          <figure>
            <div className="emb-shot">
              <img src={A + 'boardlab-01-tracks-hub-1600.webp'} srcSet={set('boardlab-01-tracks-hub', SHOTS)} sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1320px) 60vw, 730px" width={3200} height={2000} loading="lazy" decoding="async" alt="Board Lab tracks hub with the Build Path track first, followed by Basics, Husky companion, Drone, Robot arm and simulation, Home and sensors, and On-chip AI." />
            </div>
          </figure>
          <div className="emb-side">
            <div className="emb-shot">
              <img src={A + 'boardlab-02-explore-esp32-1024.webp'} srcSet={set('boardlab-02-explore-esp32', SHOTS)} sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 820px) calc(50vw - 30px), (max-width: 1320px) 37vw, 450px" width={3200} height={2000} loading="lazy" decoding="async" alt="Board Lab Explore view: a 3D ESP32 DevKitC generated in code, with pin names and board details." />
            </div>
            <div className="emb-shot">
              <img src={A + 'boardlab-04-enclosure-dispenser-case-1024.webp'} srcSet={set('boardlab-04-enclosure-dispenser-case', SHOTS)} sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 820px) calc(50vw - 30px), (max-width: 1320px) 37vw, 450px" width={3200} height={2000} loading="lazy" decoding="async" alt="Board Lab Enclosure designer showing a translucent case for the husky dispenser, with the e-stop on the lid." />
            </div>
          </div>
        </div>
        <div className="emb-cap-row">
          <p className="emb-cap"><b>Tracks hub.</b> The Build Path is the first track: a step-by-step plan for the husky watchdog, then my other projects.</p>
          <p className="emb-cap"><b>3D board view</b> and the <b>enclosure designer</b> for the dispenser case. Every 3D model is generated in code.</p>
        </div>

        <div className="emb-cards">
          <article className="emb-card">
            <span className="emb-num">01</span>
            <h3>Board Lab</h3>
            <p>An offline 3D electronics workbench with guided lessons for wiring, soldering, sensors and safety, plus an enclosure designer.</p>
            <dl>
              <div><dt>Status</dt><dd><span className="emb-pill emb-built">Built · v1.4 on my Mac</span></dd></div>
              <div><dt>Skill shown</dt><dd>Desktop app development, 3D in the browser, automated testing</dd></div>
            </dl>
          </article>
          <article className="emb-card">
            <span className="emb-num">02</span>
            <h3>Husky watchdog</h3>
            <p>A Mac camera watchdog that watches for a held sit, with a safety state machine that decides when a treat may be requested.</p>
            <dl>
              <div><dt>Status</dt><dd><span className="emb-pill emb-bench">Parts have arrived · nothing built yet</span></dd></div>
              <div><dt>Skill shown</dt><dd>Python, camera capture, safety logic</dd></div>
            </dl>
          </article>
          <article className="emb-card">
            <span className="emb-num">03</span>
            <h3>ESP32 treat dispenser</h3>
            <p>An ESP32 drives the dispenser servo and takes requests from the Mac over local HTTP. Supervised dispensing only.</p>
            <dl>
              <div><dt>Status</dt><dd><span className="emb-pill emb-bench">Parts have arrived · nothing built yet</span></dd></div>
              <div><dt>Skill shown</dt><dd>ESP32 firmware, power and safety design</dd></div>
            </dl>
          </article>
          <article className="emb-card">
            <span className="emb-num">04</span>
            <h3>Dispenser safety design</h3>
            <p>The servo runs from its own 5V supply, never USB, with a common ground and a normally closed e-stop in series that cuts power if the loop breaks.</p>
            <dl>
              <div><dt>Status</dt><dd><span className="emb-pill emb-bench">Parts have arrived · nothing built yet</span></dd></div>
              <div><dt>Skill shown</dt><dd>Power wiring, fail-safe design</dd></div>
            </dl>
          </article>
        </div>

        <div className="emb-lab" id="home-lab" aria-labelledby="emb-lab-title">
          <div className="emb-lab-head">
            <div>
              <p className="emb-eyebrow">Home lab · in progress</p>
              <h3 id="emb-lab-title">A small home lab for Linux, monitoring and hardware work.</h3>
              <p className="emb-lede">I&apos;m turning machines I already own into a small lab: an always-on Linux server, a second Linux node, my Windows GPU PC and my board fleet, all on the home network. The plan covers monitoring, hardware diagnosis, deploying and retiring boards, and secure drive erasure.</p>
            </div>
            <span className="emb-pill emb-plan emb-status">Planned · in progress</span>
          </div>

          <figure className="emb-diagram">
            <div className="emb-diagram-scroll" tabIndex={0} role="region" aria-label="Diagram of the planned home lab. Scroll sideways on a small screen. The caption and the list of data flows below describe it.">
              <img src={A + 'homelab-1600.webp'} srcSet={set('homelab', DIAGRAM)} sizes="(max-width: 600px) 1040px, (max-width: 1320px) calc(100vw - 2 * clamp(20px, 5vw, 64px)), 1200px" width={1600} height={1110} loading="lazy" decoding="async" alt="Planned home lab diagram, not built yet, in five zones. Network: a home router, and the M4 MacBook Pro, the brain of the husky watchdog. Servers and monitoring: an old work laptop as an always-on Linux server running Prometheus, Grafana, alerts and uptime checks. Compute: a Windows PC with an RTX 3080 Ti. Bench: a 2017 MacBook Pro as a second Linux node, and a secure-erase station. Edge devices: an ESP32, ESP32-CAM and Pico 2 W board fleet. Metrics flow to Prometheus, the M4 MacBook Pro talks to the ESP32 over HTTP, and uptime checks probe the boards." />
            </div>
            <p className="emb-scroll-hint">Swipe sideways to see the whole diagram →</p>
            <figcaption>Planned layout, not built yet. Five zones share the home router: Network, Servers / Monitoring, Compute, Bench and Edge devices. The network map and address table will be filled in from the real network.</figcaption>
          </figure>

          <ul className="emb-flows">
            <li><div className="emb-key emb-k-metric"><i></i>Metrics</div><p>The Windows GPU PC and the 2017 MacBook Pro send metrics to Prometheus on the Linux server. Grafana charts them, and alerts flag temperature, disk, memory or GPU problems.</p></li>
            <li><div className="emb-key emb-k-http"><i></i>HTTP to the dispenser</div><p>The M4 MacBook Pro, the watchdog&apos;s brain, sends supervised dispense requests to the ESP32 over local HTTP.</p></li>
            <li><div className="emb-key emb-k-probe"><i></i>Uptime probes</div><p>Uptime checks on the Linux server probe the ESP32, ESP32-CAM and Pico 2 W board fleet.</p></li>
          </ul>

          <div className="emb-skills" aria-label="Skills the home lab is meant to practise">
            <span className="emb-lbl">Skills practised</span>
            <span className="emb-s">Linux</span>
            <span className="emb-s">Server monitoring</span>
            <span className="emb-s">Networking protocols</span>
            <span className="emb-s">Hardware diagnosis</span>
            <span className="emb-s">Deploy and decommission</span>
            <span className="emb-s">Secure erasure</span>
          </div>
        </div>
      </div>
    </section>
  );
}
