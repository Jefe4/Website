import CaseQuantumPageInteractive from './CaseQuantumPageInteractive';

// Generated from design/CaseQuantum.dc.html by the box-side converter. Copy is verbatim from the design.
export default function CaseQuantumPage() {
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
          <p className="d2240b9e">{'Project 06 · Learning · Live on the web'}</p>{' '}
          <h1 className="d4d47f1b">{'Quantum lab'}</h1>{' '}
          <p className="d66c2335">{'An offline, in-browser quantum computing lab with 82 guided labs, from Bell states and Grover through stabilizer codes, MBQC and fault tolerance to 2026 frontiers.'}</p>{' '}
          <div className="d15895b3">
            <a className="d2448b20" href="https://quantum-lab-phi.vercel.app">
              {'Open the live site →'}
            </a>
          </div>{' '}
          <img
            src="/assets/quantum-lab-tutor-1440.webp"
            srcSet="/assets/quantum-lab-tutor-640.webp 640w, /assets/quantum-lab-tutor-1024.webp 1024w, /assets/quantum-lab-tutor-1440.webp 1440w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1440}
            height={990}
            decoding="async"
            fetchPriority="high"
            className="dd0c4f90"
            alt="Quantum lab: the Bell state lesson with the circuit, amplitudes and an optional local tutor"
          />{' '}
          <div className="df6137ef">
            {' '}
            <div className="d8a10a8f">
              <span className="d01402e7">{'My role'}</span>
              <span className="d7da4e82">
                {'The choice of topics, the small-step lab format, and the rule that every lab has tests'}
              </span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Size'}</span>
              <span className="d7da4e82">{'82 guided labs, 763 Node tests and Playwright'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Built with'}</span>
              <span className="d7da4e82">{'vanilla JS/HTML/CSS, a hand-written statevector simulator (up to 5 qubits) and a CHP stabilizer simulator, a single-HTML Node build, 763 Node tests and Playwright, a local Ollama tutor, Vercel.'}</span>
            </div>
            <div className="d8a10a8f">
              <span className="d01402e7">{'Status'}</span>
              <span className="d7da4e82">{'Live on the web'}</span>
            </div>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d4106be3" id="try">
          {' '}
          <CaseQuantumPageInteractive />{' '}
        </section>{' '}
        <section className="d767a2c8">
          {' '}
          <h2 className="dc80d679">{'What it looks like'}</h2>{' '}
          <img
            src="/assets/quantum-lab-circuit-1440.webp"
            srcSet="/assets/quantum-lab-circuit-640.webp 640w, /assets/quantum-lab-circuit-1024.webp 1024w, /assets/quantum-lab-circuit-1440.webp 1440w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1440}
            height={1125}
            decoding="async"
            loading="lazy"
            className="dd0c4f90"
            alt="The circuit editor: a two-qubit Bell circuit, probability bars and Bloch spheres, with the local tutor panel closed"
          />{' '}
          <img
            src="/assets/quantum-lab-prompt-1440.webp"
            srcSet="/assets/quantum-lab-prompt-640.webp 640w, /assets/quantum-lab-prompt-1024.webp 1024w, /assets/quantum-lab-prompt-1440.webp 1440w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1440}
            height={1125}
            decoding="async"
            loading="lazy"
            className="dd0c4f90"
            alt="The optional local Ollama tutor prompt, which teaches from the lab on screen and never leaves the computer"
          />{' '}
        </section>{' '}
        <section className="d767a2c8">
          {' '}
          <h2 className="dc80d679">{'Why I built it'}</h2>{' '}
          <div className="de47b9af">
            {' '}
            <p className="d2a0ca83">
              {
                'I want to learn the ideas behind quantum computing and how computers will behave in this new era. The interactive labs help me understand quantum properties, and I hope to use that in real-world applications in the future.'
              }
            </p>{' '}
          </div>{' '}
        </section>{' '}
        <section className="d767a2c8" id="demo">
          {' '}
          <div className="d2d0b1d3">
            <h2 className="d6d396ee">{'Evidence'}</h2>
            <ul className="d5d1b84b">
              <li className="d9784fbe">{'82 guided labs, 763 Node tests and Playwright, with a live site at quantum-lab-phi.vercel.app.'}</li>
            </ul>
          </div>{' '}

        </section>{' '}
        <section className="d2432df0">
          <div className="d2535f62">
            {' '}
            <h2 className="d77c7927">{'How it was built'}</h2>{' '}
            <p className="daca5bf4">
              {
                'AI agents wrote most of the code under my direction, and every install waited for my approval. My part: the choice of topics, the small-step lab format, and the rule that every lab has tests.'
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
          <a className="d535d683" href="/work/commute/">
            {'Next: Commute →'}
          </a>
        </div>
      </footer>{' '}
    </div>
  );
}
