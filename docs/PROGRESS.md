# BIOVERSE Progress

## Done (Phase 1, Step 1 — Project Foundation)

- **Scaffold, tooling, and CI** (`chore: scaffold frontend with tooling and CI`)
  - *How to check it:* Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` inside `frontend/`. See `.github/workflows/ci.yml`.
- **Design tokens, fonts, and app shell** (`feat: design tokens, fonts and app shell`)
  - *How to check it:* Run `npm run dev` in `frontend/` and open `/`. Verify deep-space dark theme, Space Grotesk / Inter / JetBrains Mono fonts, skip-to-content link, responsive header menu, footer source note, and example links (`TP53`, `HBB`, `INS`).
- **Scientific identifiers and provenance helpers** (`feat: identifier detection and provenance helpers with tests`)
  - *How to check it:* Run `npm test` in `frontend/` to see passing unit tests in `src/services/identifiers.test.ts` and `src/services/provenance.test.ts`.
- **Entity page, evidence badges, and search navigation** (`feat: entity page, evidence badges and search navigation`)
  - *How to check it:* Run `npm run dev` and search `TP53` (navigates to `/gene/TP53/dna` with 6 keyboard-accessible tabs), search `12345678` (navigates to `/explore?q=12345678` showing PubMed ID), and visit `/design` in dev mode to inspect tokens, buttons, and every `EvidenceBadge` variant.
- **Documentation** (`docs: architecture, data sources and progress`)
  - *How to check it:* Read `docs/ARCHITECTURE.md`, `docs/DATA_SOURCES.md`, and `docs/PROGRESS.md`.

## Next

- **Phase 1, Step 2:** Cinematic 3D landing scene (`frontend/src/scenes/`)
- **Phase 2:** Dashboard and DNA Universe
- **Phase 3:** Protein Explorer
- **Phase 5:** Alignment Studio
