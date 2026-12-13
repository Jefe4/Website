# Website

Jeffrey Gomez's portfolio website: a static Next.js site built from Claude's design handoff. It replaces the earlier recruiter site that lived in the `site/` folder of Personal-Projects. Work happens on local branches; nothing here is deployed yet.

## Portfolio site (static Next.js)

Built from Claude's design handoff (15 pages, designed at 1440 wide; the print sheet at 816 x 1056). Static export only: no server code, no API routes, no analytics or third-party scripts.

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
- Routes: `/`, `/control-room`, `/board`, `/zoom`, `/projects`, `/how-i-work`, `/story`, `/es` (Spanish, `lang="es"`), `/one-page` (prints as one US Letter page; scaled to fit on phones), `/work/*` case studies, and `/prompt-builder` (Prompt Builder v0.3, a single HTML file in `public/prompt-builder/`, copied unchanged from the handoff).
- Dark mode: `app/tokens.css` (follows the system setting; the Home Dark/Light button overrides it and is remembered in `localStorage`).
- Ask about Jeffrey (`#ask` on the home page): a fixed keyword matcher, not an AI model, with no network requests. Evidence list in `data/ask-data.json`, matcher in `lib/ask.ts`, state in `lib/vals/Ask.ts`.
- Résumé: `public/Jeffrey-Gomez-resume.pdf`, served at `/Jeffrey-Gomez-resume.pdf`. The phone number was removed at Jeffrey's request (2026-12-01). Its contact line showed the earlier address from 2026-12-02 to 2026-12-13. The contact email changed to `jeffgomez4010@gmail.com` on 2026-12-13 (Jeffrey), on the site and in the PDF. Since then the PDF is generated: edit `data/resume/resume.html` and run `node scripts/resume-pdf.mjs` (it prints the new checksum for `RESUME_SHA256` in `tests/routes.ts`). The handoff `assets/` copy was left untouched.
- Placeholders: there are none now. `scripts/check-placeholders.mjs` runs after `next build` and fails any `main` or production build if `[BRACKETED]` text comes back. It has no warn-only mode.
