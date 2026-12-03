// Gamecast page extras (Addendum 9 item 4): evidence strip and a contact sheet of real screenshots. Text comes from
// data/gamecast-page.json. Nothing here mentions odds, markets or the hosted version beyond the project text itself.
import EvidenceStrip from '@/components/showcase/EvidenceStrip';
import ContactSheet from '@/components/showcase/ContactSheet';
import raw from '@/data/gamecast-page.json';
import type { Evidence, Sheet } from '@/lib/showcase';

const d = raw as unknown as { evidence: Evidence; sheet: Sheet };

export function GamecastAfterHero() {
  return <EvidenceStrip data={d.evidence} label="Gamecast in numbers" />;
}

export function GamecastPictures() {
  return (
    <section className="sc-section" id="screens" aria-labelledby="screens-h">
      <div className="sc-head">
        <h2 className="sc-h2" id="screens-h">{d.sheet.heading}</h2>
        <p className="sc-sub">{d.sheet.sub}</p>
      </div>
      <ContactSheet data={d.sheet} id="sheet" />
    </section>
  );
}
