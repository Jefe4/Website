# Cell Explorer app (hosted at /work/cell-explorer/app/)

`public/work/cell-explorer/app/` is the static build of the Cell Explorer (Vite, React, three.js with
react-three-fiber). It is served as is by the static export. It needs no backend and makes no outside requests;
the fonts and every script are inside the folder.

Source: the Cell Explorer project v1.1, commit 9142e5d (Cell bot's repository, read-only here; not copied into this repo).

`cell-explorer-live.merged-in-5351a9b.patch` is the patch written for the first site build (v1, 2637e39). The Cell bot
merged it into its repository as 5351a9b and made the footer's site links relative, so **do not apply it again**.
It is kept only as a record. v1.1 adds sourcing (64c9804) and performance work (adc4e48: poster first, lazy three.js /
react-three-fiber chunk, Start button on phones and low-end devices, preloaded fonts). The build itself generates
`credits.html` (from CREDITS.md) and `robots.txt`.

Rebuild (in a scratch copy of the source at 9142e5d, never in the Cell Explorer repo; install packages only there):

```
npm ci && npm run build          # base is './' (relative), which works under /work/cell-explorer/app/
# then replace public/work/cell-explorer/app/ with the copy's dist/
```

Research and education only: the app's footer says so and must stay.
