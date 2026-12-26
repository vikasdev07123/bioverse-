import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ExternalLink, Sparkles } from "lucide-react";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import { usePageTitle } from "@/hooks/usePageTitle";
import { detectWebGLSupport, useReducedEffects } from "@/hooks/useReducedEffects";
import { chooseQualityTier } from "@/scenes/quality";
import { SceneErrorBoundary } from "@/scenes/SceneErrorBoundary";
import { StaticHelixFallback } from "@/scenes/StaticHelixFallback";
import { useSceneStore } from "@/stores/sceneStore";

// Lazy-load the 3D scene so Three.js never blocks the initial page paint or main JS budget.
const LandingScene = lazy(() => import("@/scenes/LandingScene"));

const EXAMPLE_GENES = [
  { symbol: "TP53", note: "Tumor protein p53" },
  { symbol: "HBB", note: "Hemoglobin subunit beta" },
  { symbol: "INS", note: "Insulin" },
] as const;

interface ModuleCardInfo {
  title: string;
  description: string;
  status: string;
  href?: string;
  icon: "dna" | "protein" | "mutation" | "network" | "alignment" | "research";
}

const MODULE_CARDS: ModuleCardInfo[] = [
  {
    title: "DNA Universe",
    description: "Inspect human genes, transcripts, exons, and raw nucleotide sequences.",
    status: "Coming soon",
    icon: "dna",
  },
  {
    title: "Protein Explorer",
    description: "Compare experimental PDB structures with predicted AlphaFold models.",
    status: "Coming soon",
    icon: "protein",
  },
  {
    title: "Mutation Lab",
    description: "Explore known sequence variants without unverified clinical claims.",
    status: "Coming soon",
    icon: "mutation",
  },
  {
    title: "Bio Network",
    description: "Trace protein–protein interactions and functional neighborhoods.",
    status: "Coming soon",
    icon: "network",
  },
  {
    title: "Alignment Studio",
    description: "Run interactive pairwise sequence alignments with transparent scoring.",
    status: "Available now: standalone app",
    href: "https://alignment-visualizer.vercel.app",
    icon: "alignment",
  },
  {
    title: "Research Intelligence",
    description: "Review PubMed literature with verifiable citations and zero fabrication.",
    status: "Coming soon",
    icon: "research",
  },
];

function ModuleIcon({ type }: { type: ModuleCardInfo["icon"] }) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5 text-accent-cyan",
    "aria-hidden": true,
  };

  switch (type) {
    case "dna":
      return (
        <svg {...shared}>
          <path d="M7 4c3 3 7 3 10 0M7 20c3-3 7-3 10 0M8 8h8M8 16h8M9 12h6" />
        </svg>
      );
    case "protein":
      return (
        <svg {...shared}>
          <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" />
          <path d="M12 3v18M5 7l7 4 7-4" opacity="0.55" />
        </svg>
      );
    case "mutation":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="8" opacity="0.45" />
          <path d="M9 12h6M12 9v6" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "network":
      return (
        <svg {...shared}>
          <circle cx="6" cy="12" r="2.2" />
          <circle cx="18" cy="7" r="2.2" />
          <circle cx="18" cy="17" r="2.2" />
          <path d="M8.2 11.2L15.8 7.8M8.2 12.8l7.6 3.4" />
        </svg>
      );
    case "alignment":
      return (
        <svg {...shared}>
          <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h16" />
        </svg>
      );
    case "research":
      return (
        <svg {...shared}>
          <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5v-16z" />
          <path d="M9 8h6M9 12h6" opacity="0.6" />
        </svg>
      );
  }
}

export default function HomePage() {
  usePageTitle("");

  const heroContentRef = useRef<HTMLDivElement>(null);
  const cardsSectionRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  const { reducedMotion, userReduced, toggleUserReduced } = useReducedEffects();
  const [webglAvailable] = useState<boolean>(detectWebGLSupport);
  const [shouldLoadScene, setShouldLoadScene] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(reducedMotion);
  const overlayOpacity = useSceneStore((state) => state.overlayOpacity);

  const qualityTier = chooseQualityTier({
    webgl: webglAvailable,
    reducedMotion,
    userReduced,
  });

  // Keep sceneStore synchronized with the current tier and motion preference.
  useEffect(() => {
    const store = useSceneStore.getState();
    store.setTier(qualityTier);
    store.setReducedMotion(reducedMotion);
    return () => {
      useSceneStore.getState().resetDive();
    };
  }, [qualityTier, reducedMotion]);

  async function runDiveBeforeNavigate() {
    await useSceneStore.getState().dive();
  }

  async function handleExampleClick(symbol: string) {
    await useSceneStore.getState().dive();
    navigate(`/gene/${symbol}`);
    useSceneStore.getState().resetDive();
  }

  // Defer loading the 3D chunk until after the first paint so text/search stay instant.
  useEffect(() => {
    if (qualityTier === "off") return;
    const rafId = window.requestAnimationFrame(() => setShouldLoadScene(true));
    return () => window.cancelAnimationFrame(rafId);
  }, [qualityTier]);

  // Subtle staggered entrance animation for the hero copy and search controls.
  useEffect(() => {
    const container = heroContentRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-item]", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Fade module cards up once when they scroll into view.
  useEffect(() => {
    if (reducedMotion || cardsVisible) return;
    const section = cardsSectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setCardsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setCardsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [reducedMotion, cardsVisible]);

  return (
    <div className="w-full">
      {/* Full-screen fade overlay driven by the camera dive transition */}
      {overlayOpacity > 0 ? (
        <div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none fixed inset-0 z-50 bg-base"
        />
      ) : null}

      {/* Full-height cinematic hero */}
      <section className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-base">
        {/* Background layer: lazy 3D scene or static inline-SVG helix fallback */}
        {qualityTier !== "off" && shouldLoadScene ? (
          <SceneErrorBoundary fallback={<StaticHelixFallback />}>
            <Suspense fallback={<StaticHelixFallback />}>
              <LandingScene />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          <StaticHelixFallback />
        )}

        {/* Dark gradient scrim guaranteeing WCAG AA contrast over every part of the scene */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-base via-base/85 to-base/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base via-transparent to-base/45"
        />

        {/* Reduce effects toggle (44px accessible touch target) */}
        <button
          type="button"
          aria-pressed={userReduced}
          onClick={toggleUserReduced}
          className="absolute right-4 bottom-4 z-20 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 rounded-full border border-border-default bg-surface/85 px-4 py-2 text-xs font-medium text-fg-secondary backdrop-blur-sm transition hover:border-border-strong hover:text-fg-primary sm:right-6 sm:bottom-6"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
          <span>{userReduced ? "Effects reduced" : "Reduce effects"}</span>
        </button>

        {/* Foreground content */}
        <div
          ref={heroContentRef}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl">
            <div
              data-hero-item
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border-default bg-surface/85 px-3.5 py-1.5 text-xs backdrop-blur-sm"
            >
              <span className="bio-seq font-semibold text-accent-cyan">Early preview</span>
              <span className="text-fg-muted">Modules arrive phase by phase</span>
            </div>

            <h1
              data-hero-item
              className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-fg-primary focus:outline-none sm:text-6xl lg:text-7xl"
            >
              Explore the{" "}
              <span className="bg-gradient-to-r from-accent-cyan to-accent-violet-text bg-clip-text text-transparent">
                Hidden
              </span>{" "}
              Universe of Life
            </h1>

            <p data-hero-item className="mt-5 text-lg text-fg-secondary sm:text-xl">
              Search a gene. Follow it from DNA to protein.
            </p>

            <div data-hero-item className="mt-8 w-full max-w-xl">
              <GlobalSearch
                size="hero"
                label="Search a human gene or scientific identifier"
                onBeforeNavigate={runDiveBeforeNavigate}
              />
            </div>

            <div
              data-hero-item
              className="mt-5 flex flex-wrap items-center gap-2 text-sm text-fg-muted"
            >
              <span>Try:</span>
              {EXAMPLE_GENES.map((gene) => (
                <button
                  key={gene.symbol}
                  type="button"
                  title={gene.note}
                  onClick={() => void handleExampleClick(gene.symbol)}
                  className="bio-seq inline-flex min-h-[36px] cursor-pointer items-center rounded-full border border-border-default bg-surface/85 px-3.5 py-1 text-xs font-medium text-fg-primary backdrop-blur-sm transition hover:border-border-strong hover:text-accent-cyan"
                >
                  {gene.symbol}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Six module overview cards */}
      <section
        ref={cardsSectionRef}
        aria-labelledby="six-ways-heading"
        className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <h2 id="six-ways-heading" className="text-3xl font-bold text-fg-primary sm:text-4xl">
            Six ways to explore
          </h2>
          <p className="mt-2 text-sm text-fg-secondary sm:text-base">
            Each module is a focused lens on the same human gene, built on open scientific data
            with clear provenance.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULE_CARDS.map((card, index) => {
            const isAvailable = Boolean(card.href);
            return (
              <article
                key={card.title}
                style={{
                  transitionDelay: cardsVisible ? `${index * 60}ms` : "0ms",
                }}
                className={`flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 transition-all duration-500 hover:border-border-default ${
                  cardsVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-default bg-surface-raised">
                      <ModuleIcon type={card.icon} />
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        isAvailable
                          ? "border-success/35 bg-success-soft text-success"
                          : "border-border-default bg-surface-raised text-fg-muted"
                      }`}
                    >
                      {card.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-fg-primary">{card.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                    {card.description}
                  </p>
                </div>

                {card.href ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-cyan transition hover:underline"
                  >
                    <span>Open Alignment Studio</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
