// Quantum lab page extras (Addendum 10): what the live app contains, and four pictures recaptured from it.
import ContactSheet from '@/components/showcase/ContactSheet';
import raw from '@/data/quantum-lab-page.json';
import type { Sheet } from '@/lib/showcase';

type Does = { heading: string; items: { title: string; text: string }[] };
const d = raw as unknown as { does: Does; sheet: Sheet };

export function QuantumWhatItDoes() {
  return (
    <section className="d767a2c8" id="does" aria-labelledby="does-h">
      <h2 className="dc80d679" id="does-h">{d.does.heading}</h2>
      <div className="de47b9af ql-does">
        {d.does.items.map((item, i) => (
          <div className="ql-does-item" key={item.title}>
            <p className="d2240b9e">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="d9d605b2">{item.title}</h3>
            <p className="d2a0ca83">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function QuantumPictures() {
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
