# BIOVERSE Architecture

> **Explore the Hidden Universe of Life**

## Core Decisions (Version 1)

- **Frontend-only application:** No custom backend, no database, and no user accounts in v1.
- **Human genes only:** Initial scope focuses on human genes and their associated records.
- **One shared entity model:** Six independent modules act as lenses on one biological entity (gene, transcript, protein, structure, variants, interactions, and literature), opened via global search and the tabbed `/gene/:id/*` entity page.
- **Independent module folders:** Each feature lives under `frontend/src/modules/<name>/` with a public `index.ts` barrel export so modules stay easy to develop, test, and lazy-load.
- **Scientific transparency:** Every record shows its source, identifier, public URL, retrieval timestamp, and evidence category (`experimental`, `predicted`, `curated`, `unreviewed`, or `ai-generated`). No clinical interpretation and no invented references.
- **Honesty rules:** No login UI, no fabricated numbers or data, decorative illustrations explicitly labeled as decorative, and truthful module status chips.

## Visual Identity v2 Design Tokens

All theme colors live as CSS custom properties in `frontend/src/index.css` so a light theme (Step 2c) can override `[data-theme="light"]` without touching components:

- **Surfaces:** `#101014` (`--bg-base`), `#16161C` (`--bg-surface`), `#1C1C24` (`--bg-surface-raised`), borders `rgba(255, 255, 255, 0.08)`
- **Text:** `#F2F2F5` primary, `#A3A3AF` muted, `#101014` text-on-lime
- **Accents:** Lime `#B7F34A`, Violet `#8057FF`, light violet text `#B7A2FF`
- **Primary CTA gradient:** `#5E3CE0` → `#BC2E29` (verified ≥ 4.5:1 with pure white `#FFFFFF` text across both stops in `src/utils/contrast.test.ts`)
- **Self-hosted typography (`@fontsource`):** Space Grotesk (display/headings), Inter (UI), JetBrains Mono (sequences/IDs/micro-labels), Instrument Serif italic (single accent word per heading)

## Reusable UI Primitives (`frontend/src/components/ui/`)

- `Button` — `primary` (gradient), `secondary` (lime outline), `ghost`; visible focus ring, `44px` minimum height.
- `Pill` — monospace status chips (`neutral`, `lime`, `violet`, `success`, `warning`).
- `SectionLabel` — uppercase mono eyebrow label with a leading hairline rule.
- `Surface` — 1px bordered card with pointer-following radial spotlight driven by CSS variables `--mx` and `--my` (disabled on touch and under `prefers-reduced-motion`).
- `Callout` — decorative SVG leader line, pulsing dot, and mono label (`aria-hidden="true"`).
- `GlowRing` — decorative radial lime glow with two thin ring outlines and a CSS-transform orbiting dot (`aria-hidden="true"`).

## 3D Landing Scene Rules (Step 2 / Step 2b)

- **100% procedural:** No external models, textures, HDR maps, or post-processing.
- **Glossy helix geometry:** Two smooth `THREE.TubeGeometry` backbones along `THREE.CatmullRomCurve3` with vertex colors blending lime (top) → violet (bottom), plus instanced two-tone `THREE.CapsuleGeometry` rungs alternating pairs.
- **Lifecycle safety:** Pauses when `document.hidden` is true or offscreen (`IntersectionObserver`), kills active GSAP tweens on unmount, and disposes manually created geometries and materials.
- **Quality tiers (`src/scenes/quality.ts`):** Starts in `high` and measures FPS after ~2s; steps **down** only (`high` ≥ 50 FPS, `medium` 35–49 FPS, `low` < 35 FPS, `off` when WebGL unavailable / reduced motion / user toggle).
- **Fallback (`StaticHelixFallback.tsx`):** Matching lime-to-violet inline SVG helix generated via `generateHelix` + `projectHelix`, inside `SceneErrorBoundary`.

## Performance Budget

- **Initial JavaScript bundle:** under **200 KB gzipped**.
- **Route-level code splitting:** All routes loaded with `React.lazy` + `Suspense`.
- **On-demand 3D chunk:** `LandingScene.tsx` (Three.js + React Three Fiber) is lazy-loaded inside `requestAnimationFrame` after first paint.

## Folder Map

```text
Bioverse/
├── .github/workflows/ci.yml   # GitHub Actions: lint, typecheck, test, build
├── docs/                      # Architecture, data source catalog, progress log
├── frontend/
│   ├── vercel.json            # SPA rewrites, security headers, asset caching
│   ├── public/                # favicon.svg, apple-touch-icon.png
│   └── src/
│       ├── components/
│       │   ├── evidence/      # EvidenceBadge and provenance UI
│       │   ├── home/          # ModuleBentoGrid, DataSourcesStrip
│       │   ├── layout/        # AppShell (header v2 + dialog menu), LogoMark
│       │   └── ui/            # Button, Pill, SectionLabel, Surface, Callout, GlowRing, GlobalSearch
│       ├── hooks/             # usePageTitle, useReducedEffects
│       ├── modules/           # dna, protein, mutation, network, alignment, research
│       ├── routes/            # Lazy-loaded route pages and router table
│       ├── scenes/            # Glossy tube helix, quality tiers, SVG fallback
│       ├── services/          # Scientific ID detection & provenance helpers
│       ├── stores/            # Zustand stores (useAppStore, sceneStore)
│       ├── test/              # Vitest + Testing Library setup
│       ├── types/             # Shared TypeScript types
│       └── utils/             # cn, contrast ratio helpers
└── README.md
```
