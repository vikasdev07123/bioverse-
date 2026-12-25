import { useRef, type KeyboardEvent } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { usePageTitle } from "@/hooks/usePageTitle";
import { AlignmentStudioPage } from "@/modules/alignment";
import { DnaUniversePage } from "@/modules/dna";
import { MutationLabPage } from "@/modules/mutation";
import { BioNetworkPage } from "@/modules/network";
import { ProteinExplorerPage } from "@/modules/protein";
import { ResearchIntelligencePage } from "@/modules/research";
import { detectIdentifier, IDENTIFIER_LABELS } from "@/services/identifiers";
import { cn } from "@/utils/cn";

const ENTITY_TABS = [
  { slug: "dna", label: "DNA" },
  { slug: "protein", label: "Protein" },
  { slug: "mutation", label: "Mutation" },
  { slug: "network", label: "Network" },
  { slug: "alignment", label: "Alignment" },
  { slug: "literature", label: "Literature" },
] as const;

type TabSlug = (typeof ENTITY_TABS)[number]["slug"];

function getActiveTab(pathname: string): TabSlug {
  const segment = pathname.split("/").filter(Boolean).at(2);
  const match = ENTITY_TABS.find((tab) => tab.slug === segment);
  return match ? match.slug : "dna";
}

export default function GenePage() {
  const { id = "" } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const decodedId = decodeURIComponent(id);
  const detected = detectIdentifier(decodedId);
  const activeTab = getActiveTab(location.pathname);

  usePageTitle(decodedId ? `${decodedId} · ${IDENTIFIER_LABELS[detected.kind]}` : "Entity");

  function selectTab(slug: TabSlug, focusButton = false) {
    navigate(`/gene/${encodeURIComponent(decodedId)}/${slug}`);
    if (focusButton) {
      const index = ENTITY_TABS.findIndex((tab) => tab.slug === slug);
      tabRefs.current[index]?.focus();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % ENTITY_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + ENTITY_TABS.length) % ENTITY_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = ENTITY_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectTab(ENTITY_TABS[nextIndex].slug, true);
    }
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="bio-seq text-xs uppercase tracking-widest text-accent-cyan">
          {IDENTIFIER_LABELS[detected.kind]}
        </p>
        <h1 className="bio-seq text-3xl font-bold text-fg-primary focus:outline-none sm:text-4xl">
          {detected.value || decodedId || "Unknown"}
        </h1>
        <p className="text-sm text-fg-secondary">
          Explore this biological entity across six modular lenses. Live database connections
          arrive starting in Phase 2.
        </p>
      </header>

      {/* Accessible tablist synchronized with the nested route URL */}
      <div
        role="tablist"
        aria-label="Entity modules"
        className="flex flex-wrap gap-1 border-b border-border-subtle pb-2"
      >
        {ENTITY_TABS.map((tab, index) => {
          const isActive = tab.slug === activeTab;
          return (
            <button
              key={tab.slug}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`tab-${tab.slug}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.slug}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectTab(tab.slug)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "cursor-pointer rounded-md px-3.5 py-2 text-sm font-medium transition",
                isActive
                  ? "bg-accent-cyan-soft text-accent-cyan ring-1 ring-accent-cyan/40"
                  : "text-fg-secondary hover:bg-surface-raised hover:text-fg-primary",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
      >
        <Routes>
          <Route index element={<Navigate to="dna" replace />} />
          <Route path="dna" element={<DnaUniversePage entityId={detected.value} />} />
          <Route path="protein" element={<ProteinExplorerPage entityId={detected.value} />} />
          <Route path="mutation" element={<MutationLabPage entityId={detected.value} />} />
          <Route path="network" element={<BioNetworkPage entityId={detected.value} />} />
          <Route path="alignment" element={<AlignmentStudioPage entityId={detected.value} />} />
          <Route
            path="literature"
            element={<ResearchIntelligencePage entityId={detected.value} />}
          />
          <Route path="*" element={<Navigate to="dna" replace />} />
        </Routes>
      </div>
    </div>
  );
}
