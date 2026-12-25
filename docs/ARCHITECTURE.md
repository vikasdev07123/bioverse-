# BIOVERSE Architecture

> **Explore the Hidden Universe of Life**

## Core Decisions (Version 1)

- **Frontend-only application:** No custom backend, no database, and no user accounts in v1.
- **Human genes only:** Initial scope focuses on human genes and their associated records.
- **One shared entity model:** Six independent modules act as lenses on one biological entity (gene, transcript, protein, structure, variants, interactions, and literature), opened via global search and the tabbed `/gene/:id/*` entity page.
- **Independent module folders:** Each feature lives under `frontend/src/modules/<name>/` with a public `index.ts` barrel export so modules stay easy to develop, test, and lazy-load.
- **Scientific transparency:** Every record shows its source, identifier, public URL, retrieval timestamp, and evidence category (`experimental`, `predicted`, `curated`, `unreviewed`, or `ai-generated`). No clinical interpretation and no invented references.
- **Accessibility & responsiveness:** Semantic HTML landmarks, skip-to-content link, visible focus rings, `prefers-reduced-motion` support, focus management on route changes, and `eslint-plugin-jsx-a11y` checks in CI.

## Services Layer Rules

When real API calls are added in later steps, every service under `frontend/src/services/` must follow these rules:

1. Return both the parsed domain data and a `SourceRef` provenance object created via `createSourceRef(...)`.
2. Handle missing records, network failures, and unexpected payloads gracefully with clear, user-readable states.
3. Cache requests and deduplicate fetches with **TanStack Query** (`QueryClient`).
4. Never embed secret API keys or private credentials in frontend code.

## Performance Budget

Designed for an ordinary laptop (Intel i5, 2 GB GPU):

- **Initial JavaScript bundle:** under **200 KB gzipped** (currently **~94 KB gzipped**).
- **Route-level code splitting:** All routes are loaded via `React.lazy` + `Suspense`.
- **On-demand 3D code:** WebGL / 3D scene bundles (added in Step 2) must be dynamically imported only on pages that display them.
- **Self-hosted fonts:** Loaded locally via `@fontsource` to avoid third-party CDN latency and layout shifts.

## Folder Map

```text
Bioverse/
├── .github/workflows/ci.yml   # GitHub Actions: lint, typecheck, test, build
├── docs/                      # Architecture, data source catalog, progress log
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── evidence/      # EvidenceBadge and provenance UI
│       │   ├── layout/        # AppShell, header, footer, logo mark
│       │   └── ui/            # Shared primitives (Button, GlobalSearch)
│       ├── hooks/             # Custom React hooks (usePageTitle)
│       ├── modules/
│       │   ├── dna/           # DNA Universe (Phase 2)
│       │   ├── protein/       # Protein Explorer (Phase 3)
│       │   ├── mutation/      # Mutation Lab (Phase 4)
│       │   ├── network/       # Bio Network (Phase 4)
│       │   ├── alignment/     # Alignment Studio (Phase 5)
│       │   └── research/      # Research Intelligence (Phase 6)
│       ├── routes/            # Lazy-loaded route pages and router table
│       ├── scenes/            # 3D scenes (Step 2)
│       ├── services/          # Scientific ID detection & provenance helpers
│       ├── stores/            # Zustand state stores (recent searches, UI)
│       ├── test/              # Vitest + Testing Library setup
│       ├── types/             # Shared TypeScript types
│       └── utils/             # General utility helpers
└── README.md
```
