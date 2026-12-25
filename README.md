# BIOVERSE

> **Explore the Hidden Universe of Life**

BIOVERSE is a bioinformatics exploration platform combining a cinematic 3D landing experience with a professional scientific dashboard. It presents six modular lenses—**DNA Universe**, **Protein Explorer**, **Mutation Lab**, **Bio Network**, **Alignment Studio**, and **Research Intelligence**—centered on a single biological entity (a human gene, its transcripts, protein, structure, variants, interactions, and literature).

## Scope (Version 1)

- Frontend-only, human genes only, no backend, no user accounts.
- Planned public data sources: Ensembl, UniProt, RCSB PDB, AlphaFold DB, STRING, PubMed, and NCBI.
- Scientific rules:
  - Always show the source and identifier for every record.
  - Clearly label **experimental**, **predicted**, **curated**, **unreviewed**, and **AI-generated** data.
  - Never invent results or references.
  - No clinical interpretation.
  - Handle missing records gracefully.
- Designed to run smoothly on an ordinary laptop (Intel i5, 2 GB GPU) with lazy loading, light 3D scenes, accessibility, and responsive layouts.

## Tech Stack

- **Vite** + **React** + **TypeScript** (strict mode)
- **Tailwind CSS** (v4, CSS variable design tokens)
- **React Router** (nested routes, lazy-loaded pages)
- **Zustand** (lightweight client state)
- **TanStack Query** (async caching & request state, ready for Phase 2+)
- **Self-hosted Fonts** (`@fontsource`: Space Grotesk, Inter, JetBrains Mono)
- **ESLint** (including `eslint-plugin-jsx-a11y`) + **Prettier**
- **Vitest** + **Testing Library**

## Getting Started

Prerequisites: **Node.js 20+** and **npm**.

```bash
cd frontend
npm install
npm run dev
```

### Available Scripts (run inside `frontend/`)

| Script | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Typecheck and build the production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint (with accessibility rules) |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm test` | Run Vitest unit and component tests |

## Project Structure

```text
.
├── .github/workflows/ci.yml   # GitHub Actions CI pipeline
├── docs/                      # Architecture, data sources, progress notes
├── frontend/                  # Vite + React + TypeScript application
│   └── src/
│       ├── components/        # Reusable UI, layout, and evidence components
│       ├── hooks/             # Custom React hooks
│       ├── modules/           # Six independent feature modules
│       ├── routes/            # Route definitions and page components
│       ├── scenes/            # 3D scenes (Step 2)
│       ├── services/          # Scientific identifier & provenance helpers
│       ├── stores/            # Zustand stores
│       ├── types/             # Shared TypeScript types
│       └── utils/             # General utility helpers
└── README.md
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Data Sources](docs/DATA_SOURCES.md)
- [Progress](docs/PROGRESS.md)
