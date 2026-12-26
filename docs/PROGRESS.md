# BIOVERSE Progress

## Done

### Phase 1, Step 1 — Project Foundation

- **Scaffold, tooling, and CI** (`chore: scaffold frontend with tooling and CI`)
  - *How to check it:* Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` inside `frontend/`. See `.github/workflows/ci.yml`.
- **Design tokens, fonts, and app shell** (`feat: design tokens, fonts and app shell`)
  - *How to check it:* Run `npm run dev` in `frontend/` and open `/`. Verify deep-space dark theme, Space Grotesk / Inter / JetBrains Mono fonts, skip-to-content link, responsive header menu, footer source note, and example links (`TP53`, `HBB`, `INS`).
- **Scientific identifiers and provenance helpers** (`feat: identifier detection and provenance helpers with tests`)
  - *How to check it:* Run `npm test` in `frontend/` to verify `src/services/identifiers.test.ts` and `src/services/provenance.test.ts`.
- **Entity page, evidence badges, and search navigation** (`feat: entity page, evidence badges and search navigation`)
  - *How to check it:* Search `TP53` (navigates to `/gene/TP53/dna` with 6 keyboard-accessible tabs), search `12345678` (navigates to `/explore?q=12345678`), and visit `/design` in dev mode.
- **Documentation** (`docs: architecture, data sources and progress`)
  - *How to check it:* Read `docs/ARCHITECTURE.md`, `docs/DATA_SOURCES.md`, and `docs/PROGRESS.md`.

### Phase 1, Step 2 — Cinematic Landing Scene

- **Helix geometry and quality tiers** (`feat: helix geometry and quality tier logic with tests`)
  - *How to check it:* Run `npm test` in `frontend/` to verify `src/scenes/helix.test.ts` and `src/scenes/quality.test.ts`.
- **Procedural 3D landing scene** (`feat: procedural cinematic landing scene`)
  - *How to check it:* Run `npm run dev` and open `/?debug=fps` to see the live quality tier (`high`, `medium`, or `low`) and measured FPS overlay in the bottom-right corner. Switch browser tabs or scroll past the hero to pause rendering.
- **Hero layout, static fallback, toggle, and module cards** (`feat: landing page hero, fallback, reduce-effects toggle and module cards`)
  - *How to check it:* On `/`, click **Reduce effects** in the hero corner to toggle the static inline-SVG helix fallback (preference persists across reloads via `localStorage`). Resize to `360px` to verify mobile readability. Scroll down to see the six module cards fade in and test the Alignment Studio external link.
- **Camera dive transition** (`feat: camera dive transition on search`)
  - *How to check it:* With 3D enabled, submit a gene search or click `TP53` / `HBB` / `INS` on `/` to see the camera glide forward while fading to the background color before navigating. Run `npm test` to verify `src/stores/sceneStore.test.ts`.
- **Deployment config and docs** (`chore: vercel config and docs for landing scene`)
  - *How to check it:* Inspect `frontend/vercel.json` and verify `npm run build` outputs the 3D scene as its own lazy-loaded chunk.

## Next

- **Phase 1, Step 3:** Verify live browser access and rate limits for public APIs
- **Phase 2:** Dashboard and DNA Universe
- **Phase 3:** Protein Explorer
- **Phase 4:** Mutation Lab & Bio Network
- **Phase 5:** Alignment Studio
- **Phase 6:** Research Intelligence
