# BIOVERSE Architecture

> **Explore the Hidden Universe of Life**

## Core Decisions (Version 1)

- **Frontend-only application:** No custom backend, no database, and no user accounts in v1.
- **Human genes only:** Initial scope focuses on human genes and their associated records.
- **One shared entity model:** Six independent modules act as lenses on one biological entity (gene, transcript, protein, structure, variants, interactions, and literature), opened via global search and the tabbed `/gene/:id/*` entity page.
- **Independent module folders:** Each feature lives under `frontend/src/modules/<name>/` with a public `index.ts` barrel export so modules stay easy to develop, test, and lazy-load.
- **Scientific transparency:** Every record shows its source, identifier, public URL, retrieval timestamp, and evidence category (`experimental`, `predicted`, `curated`, `unreviewed`, or `ai-generated`). No clinical interpretation and no invented references.
- **Accessibility & responsiveness:** Semantic HTML landmarks, skip-to-content link, visible focus rings, `prefers-reduced-motion` support, focus management on route changes, and `eslint-plugin-jsx-a11y` checks in CI.

## 3D Landing Scene Rules (Step 2)

Target hardware is an ordinary laptop (Intel i5, 2 GB GPU):

- **100% procedural:** No external 3D models, image textures, HDR environment maps, or post-processing passes (no bloom). Glow is achieved with emissive materials and additive-blended vertex-colored particles.
- **Minimal dependencies:** Uses only `three`, `@react-three/fiber`, and `gsap`.
- **Instanced geometry:** The DNA double helix uses three `THREE.InstancedMesh` objects (strand A spheres, strand B spheres, base-pair cylinder rungs) and the particle field uses a single `THREE.Points` draw call.
- **Lifecycle safety:** Pauses rendering when `document.hidden` is true or the hero leaves the viewport (`IntersectionObserver`), kills active GSAP tweens on unmount, and calls `.dispose()` on manually created geometries and materials.
- **Decorative canvas:** Marked `aria-hidden="true"` and `tabIndex={-1}` so screen readers and keyboard users go straight to the headline and search box.

### Quality Tiers

Managed by `frontend/src/scenes/quality.ts`. The scene starts in `high` and measures FPS after ~2 seconds; it only ever steps **down** (never back up) to prevent flicker on borderline hardware.

| Tier | Condition | Particles | Helix Steps | Max DPR |
| --- | --- | --- | --- | --- |
| `high` | Default, or FPS ≥ 50 | 1800 | 72 | 1.5 |
| `medium` | FPS 35–49 | 1000 | 56 | 1.25 |
| `low` | FPS < 35 | 500 | 40 | 1.0 |
| `off` | No WebGL, `prefers-reduced-motion`, or "Reduce effects" toggled on | Static SVG | Static SVG (36) | — |

### Fallback Behavior

When the tier is `off`, WebGL is unavailable, or the lazy 3D chunk fails to load (`SceneErrorBoundary`), the hero renders `StaticHelixFallback.tsx`: radial cyan/violet gradients over `#05060f` plus an inline SVG helix generated with `generateHelix` and `projectHelix`. The hero text and search box remain usable before the 3D chunk finishes loading.

## Services Layer Rules

When real API calls are added in later steps, every service under `frontend/src/services/` must follow these rules:

1. Return both the parsed domain data and a `SourceRef` provenance object created via `createSourceRef(...)`.
2. Handle missing records, network failures, and unexpected payloads gracefully with clear, user-readable states.
3. Cache requests and deduplicate fetches with **TanStack Query** (`QueryClient`).
4. Never embed secret API keys or private credentials in frontend code.

## Performance Budget

- **Initial JavaScript bundle:** under **200 KB gzipped**.
- **Route-level code splitting:** All routes are loaded via `React.lazy` + `Suspense`.
- **On-demand 3D chunk:** `LandingScene.tsx` (and Three.js / React Three Fiber) is lazy-loaded inside `requestAnimationFrame` after first paint, never bundled into the main entry chunk.
- **Self-hosted fonts:** Loaded locally via `@fontsource` to avoid third-party CDN latency and layout shifts.

## Folder Map

```text
Bioverse/
├── .github/workflows/ci.yml   # GitHub Actions: lint, typecheck, test, build
├── docs/                      # Architecture, data source catalog, progress log
├── frontend/
│   ├── vercel.json            # SPA rewrites, security headers, asset caching
│   └── src/
│       ├── components/
│       │   ├── evidence/      # EvidenceBadge and provenance UI
│       │   ├── layout/        # AppShell, header, footer, logo mark
│       │   └── ui/            # Shared primitives (Button, GlobalSearch)
│       ├── hooks/             # Custom React hooks (usePageTitle, useReducedEffects)
│       ├── modules/           # dna, protein, mutation, network, alignment, research
│       ├── routes/            # Lazy-loaded route pages and router table
│       ├── scenes/            # Procedural 3D helix, quality tiers, SVG fallback
│       ├── services/          # Scientific ID detection & provenance helpers
│       ├── stores/            # Zustand stores (useAppStore, sceneStore)
│       ├── test/              # Vitest + Testing Library setup
│       ├── types/             # Shared TypeScript types
│       └── utils/             # General utility helpers
└── README.md
```
