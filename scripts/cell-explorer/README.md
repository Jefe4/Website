# Cell Explorer app (hosted at /work/cell-explorer/app/)

`public/work/cell-explorer/app/` is the static build of the Cell Explorer (Vite, React, three.js with
react-three-fiber). It is served as is by the static export. It needs no backend and makes no outside requests;
the fonts and every script are inside the folder.

Source: the Cell Explorer project, commit 2637e39 (Cell bot's repository, read-only here; not copied into this repo).
`cell-explorer-live.patch` holds the small changes made for the site, applied to that commit:

- `index.html`: description lists all six cells; a `<noscript>` message linking back to the case study.
- `src/scene/Stage.tsx`: shows a clear message instead of the 3D view when WebGL is missing or fails to start
  (the parts list, descriptions, sizes chart and sources keep working); the canvas stops drawing while the tab is hidden.
- `src/App.tsx`: Glow (bloom, which redraws every frame) starts off when the system asks for reduced motion;
  a footer with links to the case study and to the credits page; `no-gl` class so the parts list stays visible on phones without WebGL.
- `src/styles.css`: styles for those.
- `scripts/credits.mjs`: renders the project's CREDITS.md to `credits.html` (software, fonts and source licenses).

Rebuild (in a scratch copy of the source, never in the Cell Explorer repo; install packages only there):

```
git apply cell-explorer-live.patch        # inside the copy
npm ci && node scripts/credits.mjs && npx vite build --base=/work/cell-explorer/app/
# then replace public/work/cell-explorer/app/ with the copy's dist/
```

Research and education only: the app's footer says so and must stay.
