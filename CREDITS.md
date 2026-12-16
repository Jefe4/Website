# Credits for the UI polish pass (RES-10)

Every effect in this pass is **original code written for this site**, in plain CSS and React, with no new packages. Nothing was
copied or pasted from any library. The libraries below only gave me the idea of an effect; I read their public pages and wrote
my own version. Licences were checked on 7 December 2026 from each project's own LICENSE file or terms page.

| Idea in this site | Inspired by | Source | Licence found | How it was used |
|---|---|---|---|---|
| The skills marquee (`components/SkillMarquee.tsx`, `.mq-*` in `app/polish.css`): an endless row that pauses on hover | Magic UI, Marquee | https://magicui.design/docs/components/marquee | MIT, copyright Magic UI (`LICENSE.md` in github.com/magicuidesign/magicui) | **Inspired by.** The idea (a looping row with a pause on hover, made seamless by repeating the content) is general. My version is a different structure: a two-list track moved with a CSS `translate`, a real Pause button, an `aria-hidden` loop copy, and a plain wrapped list for reduced motion. No Magic UI code is used. |
| The soft light that follows the pointer on a project card (`components/Polish.tsx`, `::after` on cards) | Magic UI, Magic Card | https://magicui.design/docs/components/magic-card | MIT, copyright Magic UI | **Inspired by.** Mine is a CSS radial gradient driven by two custom properties (`--mx`, `--my`) set by a 20-line pointer handler. No Magic UI code is used. |
| The same pointer light, and the idea of a card that lifts on hover | React Bits, Spotlight Card | https://reactbits.dev/components/spotlight-card | MIT **plus the Commons Clause** (`LICENSE.md` in github.com/DavidHDev/react-bits: you may use the components in a site, but not sell, sublicense or redistribute them or a ported version) | **Inspired by only, nothing adapted.** I read only the public description page, not the source. Because of the Commons Clause I did not port or adapt any React Bits code, which keeps this repo clear of it. |
| Scroll reveal, staged hero entrance, floating card stack, drawn underline, drifting glow | General CSS techniques (scroll-driven animations, keyframes, individual `translate` / `rotate` / `scale` properties) | https://developer.mozilla.org/docs/Web/CSS/animation-timeline | Documentation, no code taken | **Own code.** Nothing adapted. |
| Component libraries checked for licence only | 21st.dev | https://21st.dev/terms | **No single licence.** Components belong to their individual authors, each under its own terms; the site's terms forbid republishing demos, previews and media and require a link back when a component is redistributed | **Not used.** Unclear per-component licensing, so no code or idea was taken. |
| | Uiverse.io | https://github.com/uiverse-io/galaxy | MIT, copyright 2023 Uiverse.io | **Not used** in this pass. Licence recorded for later: permissive, would need attribution if any element were adapted. |
| Reference sites | Mobbin, Inspora, Designeer | https://mobbin.com , https://inspora.design , https://designeer.xyz | Not libraries; their screenshots and designs are the owners' work and not licensed for reuse | **Reference only.** Nothing copied; no screenshot or asset is in this repo. |

## Rules this pass followed

- Only MIT, Apache-2.0 or similarly permissive code may be adapted, with attribution here. Nothing in this pass needed adapting.
- GPL, Commons Clause, "no redistribution" and unclear licences are not used as a code source.
- No new dependencies (`package.json` is unchanged), no analytics, no outside requests, self-hosted fonts only.
- Every animation is off with `prefers-reduced-motion: reduce` and has a plain finished state.

# Space home (branch space-home, 11 December 2026)

| Piece | Source | Licence | How it was used |
|---|---|---|---|
| Globe coastlines (`data/space-home/land.json`) | Natural Earth 1:110m land, via world-atlas 2.0.2 (Mike Bostock), read from the copy Perspective already bundles (`src/components/globe/data/countries-110m.json`) | Natural Earth: public domain. world-atlas: ISC | **Data only.** Decoded, simplified (Douglas-Peucker, 0.3 degree) and delta-encoded by my own script, `scripts/space-land.py` (standard library only). |
| The globe, the stars, the scroll steps (`lib/space/engine.ts`) | None | n/a | **Own code.** Hand-written orthographic projection on a 2D canvas; no map or animation library. |
| Ideas for a pinned scroll story, a ticker, a bento grid | The inspiration sites in DESIGN-space-home.md section 5 | See the table above | **Patterns only.** No code read or copied. |

# Globe experience home (branch globe-experience, 15 December 2026)

| Piece | Source | Licence | How it was used |
|---|---|---|---|
| Scroll choreography, shaders, lenses, project orbit (`components/globe/engine.ts`, `globe-proto.css`) | The handoff package's `reference-prototype.html`, made for Jeffrey (`~/Projects/_Handoff/globe-experience`) | Jeffrey's own | **Ported** by `components/globe/port.py` (ids prefixed, styles scoped, npm libraries instead of CDN). |
| Data layer (`lib/globe-data.js`) | Same handoff package | Jeffrey's own | Copied as is. Includes the 15 Dec 2026 headline snapshot (headlines and outlet names only, no article text). |
| three 0.187.0 | npm `three` | MIT | 3D globe. Loaded only on the home page, after load, by dynamic import. |
| motion 11.18.2 | npm `motion` | MIT | Iris wipe and card tilt. Same loading as three. |
| animejs 3.2.2 | npm `animejs` | MIT | Headline reveals and number ticker. Same loading as three. |
| Instrument Serif | Google Fonts via `next/font` (self-hosted at build time) | OFL 1.1 | Globe headlines and the boarding pass. |
| Live data | Watchtower's public feeds (feed.json, status.json, breaches.json), CISA KEV via Watchtower, ransomware.live claims via Watchtower | Jeffrey's own app | Read in the browser once the globe is on screen; ransomware entries labelled as unconfirmed claims. |

Approved: Jeffrey 2026-12-15 20:44 ET app chat (three, motion and animejs as new dependencies; site stays a static export).
