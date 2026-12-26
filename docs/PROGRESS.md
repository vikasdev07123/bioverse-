# BIOVERSE Progress

## Done

### Phase 1, Step 1 — Project Foundation
- Scaffold, tooling, CI, design tokens v1, app shell, identifier detection, provenance helpers, entity page with 6 accessible tabs, `EvidenceBadge`, and docs.

### Phase 1, Step 2 — Cinematic Landing Scene
- Procedural helix math & quality tier logic, lazy-loaded 3D scene with FPS step-down & `?debug=fps` overlay, hero layout, static SVG fallback, `Reduce effects` toggle, camera dive transition, and `frontend/vercel.json`.

### Phase 1, Step 2b — Visual Identity v2
- **Design tokens v2, fonts, and base components** (`feat: design tokens v2, fonts and base components`)
  - *How to check it:* Run `npm test` to verify `src/utils/contrast.test.ts`, and open `/design` in dev mode to inspect every v2 color token, font (including Instrument Serif italic), button, pill, spotlight `Surface`, `Callout`, and `GlowRing`.
- **Header v2 and accessible mobile menu** (`feat: header v2 and mobile menu`)
  - *How to check it:* Scroll past 24px on `/` to see the header transition from transparent to translucent blurred dark surface. Resize below 900px and open the menu to verify focus trap, `Esc` closing, inert background, and focus return.
- **Hero v2 with glossy helix, glow ring, and callouts** (`feat: hero v2 with glossy helix, glow ring and callouts`)
  - *How to check it:* Visit `/` on desktop (≥ 1024px) to view the uppercase `EXPLORE` lime headline, bordered search block with `Begin Exploration` gradient pill, glossy lime-to-violet `TubeGeometry` helix, `GlowRing`, faint molecule art, and three leader-line callouts. Toggle **Reduce effects** to verify the matching static SVG fallback.
- **Module bento grid and data sources strip** (`feat: module bento grid and data sources strip`)
  - *How to check it:* Scroll below the hero to inspect the `#01–#06` bento cards with inline SVG illustrations, hover spotlight, Alignment Studio link, and the pausing data sources marquee (static wrapped list under `prefers-reduced-motion`).
- **Focus bug fix** (included in Feature 4)
  - *How to check it:* `usePageTitle` now skips moving focus to `<h1>` if the user has already focused an input or interactive element, preventing stolen cursors during fast typing.

## Next

- **Phase 1, Step 2c:** Light theme, tactile toggle, and micro-interactions
- **Phase 1, Step 3:** Verify live browser access and rate limits for public APIs
- **Phase 2:** Dashboard and DNA Universe
- **Phase 3:** Protein Explorer
- **Phase 4:** Mutation Lab & Bio Network
- **Phase 5:** Alignment Studio
- **Phase 6:** Research Intelligence
