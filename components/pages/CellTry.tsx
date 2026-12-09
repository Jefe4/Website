// Cell Explorer: the "open the app" block on /work/cell-explorer/. The app itself is a static build under
// /work/cell-explorer/app/ (see scripts/cell-explorer/README.md). Draft copy: needs Jeffrey's approval.
export default function CellTry() {
  return (
    <section className="d767a2c8 ce-try" id="try" aria-labelledby="try-h">
      <h2 className="dc80d679" id="try-h">{'Try it yourself'}</h2>
      <div className="de47b9af">
        <p className="d2a0ca83">{'The real app runs on this site, in your browser. There is no account, nothing is sent anywhere and it makes no outside requests. Pick a cell, turn it around, click a part and press P to play its process.'}</p>
        <p className="ce-try-row">
          <a className="ce-open" href="/work/cell-explorer/app/">{'Open the 3D explorer'}<span aria-hidden="true">{'→'}</span></a>
          <a className="ce-credits" href="/work/cell-explorer/app/credits.html">{'Credits and licenses'}</a>
        </p>
        <p className="d2a0ca83 ce-try-fine">{'It needs WebGL for the 3D view. Without WebGL the parts list, descriptions and sources still work. It works from the keyboard. It starts with a still picture of the cell: on a computer the 3D view loads by itself once the page is ready, and on a phone you tap Start the 3D view. It starts with Glow off if your system asks for reduced motion, and on low-end devices. Research and education only, not medical advice.'}</p>
      </div>
    </section>
  );
}
