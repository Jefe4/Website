# Website

My personal/recruiter website. Work in progress: for now the site lives in the `site/` folder of [Personal-Projects](https://github.com/Jefe4/Personal-Projects) (on a work-in-progress branch, not merged to `main` yet), and this repo is reserved for it.

## Portfolio site (static Next.js)

Built from Claude's design handoff (12 pages, designed at 1440 wide). Static export only: no server code, no API routes, no analytics or third-party scripts.

```sh
npm ci                     # install (Next.js, React, TypeScript, Playwright, axe)
npm run build              # static export into out/
npm run preview            # serve out/ at http://127.0.0.1:4317/ (Python standard library)
npx playwright install chromium   # once, for the tests
npm run test:e2e           # smoke, interactions, axe, links, no horizontal scroll, data checks
```

- Pages live in `app/**/page.tsx`; their markup is in `components/pages/*` (generated from the design files, copy verbatim).
- Interactions: `lib/vals/*` (threat demo, control room filter, plain/technical switch, zoom, tours).
- Shared tokens: `app/tokens.css`; shared classes from the design: `app/design.css`.
- Contact address: `lib/site.ts` (`CONTACT_EMAIL`).
- Placeholders in square brackets are still visible on purpose for review. Each must be filled or removed before any deploy.
