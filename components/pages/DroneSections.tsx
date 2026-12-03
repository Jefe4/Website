// Drone page extras (Addendum 9 item 3): the reason, four simulation numbers, a clip and a contact sheet of
// pictures from the simulator and its replay viewer. Text and numbers come from data/drone-sim.json.
import EvidenceStrip from '@/components/showcase/EvidenceStrip';
import ClipPlayer from '@/components/showcase/ClipPlayer';
import ContactSheet from '@/components/showcase/ContactSheet';
import raw from '@/data/drone-sim.json';
import type { Evidence, Run, Sheet } from '@/lib/showcase';

const d = raw as unknown as { why: string; evidence: Evidence; run: Run; sheet: Sheet };

export function DroneAfterHero() {
  return (
    <>
      <EvidenceStrip data={d.evidence} label="Drone simulation results" />
      <section className="d767a2c8" aria-labelledby="drone-why">
        <h2 className="dc80d679" id="drone-why">{'Why I am building it'}</h2>
        <div className="de47b9af">
          <p className="d2a0ca83">{d.why}</p>
        </div>
      </section>
    </>
  );
}

export function DroneSimulator() {
  return (
    <>
      <section className="sc-section" id="run" aria-labelledby="run-h">
        <div className="sc-head">
          <h2 className="sc-h2" id="run-h">{d.run.heading}</h2>
          <p className="sc-sub">{d.run.sub}</p>
        </div>
        <ClipPlayer data={d.run} id="clips" />
        <p className="sc-note">{d.run.note}</p>
      </section>
      <section className="sc-section" id="screens" aria-labelledby="screens-h">
        <div className="sc-head">
          <h2 className="sc-h2" id="screens-h">{d.sheet.heading}</h2>
          <p className="sc-sub">{d.sheet.sub}</p>
        </div>
        <ContactSheet data={d.sheet} id="sheet" />
      </section>
    </>
  );
}
