import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ExternalLink, Sparkles } from "lucide-react";
import { Callout } from "@/components/ui/Callout";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import { GlowRing } from "@/components/ui/GlowRing";
import { Pill } from "@/components/ui/Pill";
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
}

const MODULE_CARDS: ModuleCardInfo[] = [
  {
    title: "DNA Universe",
    description: "Inspect human genes, transcripts, exons, and raw nucleotide sequences.",
    status: "Coming soon",
  },
  {
    title: "Protein Explorer",
    description: "Compare experimental PDB structures with predicted AlphaFold models.",
    status: "Coming soon",
  },
  {
    title: "Mutation Lab",
    description: "Explore known sequence variants without unverified clinical claims.",
    status: "Coming soon",
  },
  {
    title: "Bio Network",
    description: "Trace protein–protein interactions and functional neighborhoods.",
    status: "Coming soon",
  },
  {
    title: "Alignment Studio",
    description: "Run interactive pairwise sequence alignments with transparent scoring.",
    status: "Available now: standalone app",
    href: "https://alignment-visualizer.vercel.app",
  },
  {
    title: "Research Intelligence",
    description: "Review PubMed literature with verifiable citations and zero fabrication.",
    status: "Coming soon",
  },
];

/** Very faint decorative hexagon and molecule line art (~6% opacity). */
function MoleculeLineArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 600"
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
    >
      <g stroke="#F2F2F5" strokeWidth="1">
        <path d="M120 90l42 24v48l-42 24-42-24v-48l42-24z" />
        <path d="M162 114l42 24v48l-42 24" />
        <path d="M620 80l48 28v56l-48 28-48-28v-56l48-28z" />
        <path d="M668 164l52 30" />
        <circle cx="720" cy="194" r="6" />
        <path d="M560 440l40 23v46l-40 23-40-23v-46l40-23z" />
        <path d="M520 463l-48-28" />
        <circle cx="472" cy="435" r="5" />
      </g>
    </svg>
  );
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

  useEffect(() => {
    if (qualityTier === "off") return;
    const rafId = window.requestAnimationFrame(() => setShouldLoadScene(true));
    return () => window.cancelAnimationFrame(rafId);
  }, [qualityTier]);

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
      {/* Dive fade overlay matching #101014 base color */}
      {overlayOpacity > 0 ? (
        <div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none fixed inset-0 z-50 bg-base"
        />
      ) : null}

      {/* Full-height cinematic hero v2 */}
      <section className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-base pt-16">
        <MoleculeLineArt />

        {/* Ambient glow ring behind the helix */}
        <GlowRing className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-60 md:left-auto md:right-[2%] md:translate-x-0 md:opacity-90" />

        {/* Background layer: lazy 3D scene or matching static inline-SVG helix fallback */}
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-base via-base/85 to-base/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base via-transparent to-base/55"
        />

        {/* Decorative molecular callouts on large screens (1024px+) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
        >
          <Callout
            label="Sugar-phosphate backbone"
            align="right"
            tone="lime"
            className="absolute right-[24%] top-[24%]"
          />
          <Callout
            label="A-T pair: 2 hydrogen bonds"
            align="left"
            tone="lime"
            className="absolute right-[4%] top-[52%]"
          />
          <Callout
            label="G-C pair: 3 hydrogen bonds"
            align="right"
            tone="violet"
            className="absolute right-[21%] bottom-[22%]"
          />
        </div>

        {/* Reduce effects toggle (44px accessible touch target) */}
        <button
          type="button"
          aria-pressed={userReduced}
          onClick={toggleUserReduced}
          className="absolute right-4 bottom-4 z-20 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 rounded-full border border-border-default bg-surface/85 px-4 py-2 text-xs font-medium text-fg-secondary backdrop-blur-sm transition hover:border-border-strong hover:text-fg-primary sm:right-6 sm:bottom-6"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent-lime" aria-hidden="true" />
          <span>{userReduced ? "Effects reduced" : "Reduce effects"}</span>
        </button>

        {/* Foreground editorial copy and search block */}
        <div
          ref={heroContentRef}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl">
            <div data-hero-item className="flex flex-wrap items-center gap-2.5">
              <Pill tone="lime">Early preview</Pill>
              <span className="text-xs text-fg-muted">Modules arrive phase by phase</span>
            </div>

            <h1
              data-hero-item
              className="mt-6 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-fg-primary focus:outline-none"
            >
              <span className="block text-accent-lime">Explore</span>{" "}
              <span className="block">The Hidden Universe of Life</span>
            </h1>

            <p
              data-hero-item
              className="mt-6 max-w-xl text-base leading-relaxed text-fg-secondary sm:text-lg"
            >
              From DNA sequences to protein structures. Discover, analyze and understand the
              universe of bioinformatics.
            </p>

            <div data-hero-item className="mt-8 w-full max-w-xl">
              <GlobalSearch
                size="hero"
                label="Search a human gene or scientific identifier"
                buttonLabel="Begin Exploration"
                onBeforeNavigate={runDiveBeforeNavigate}
              />
            </div>

            <div
              data-hero-item
              className="mt-5 flex flex-wrap items-center gap-2 text-sm text-fg-muted"
            >
              <span className="bio-seq text-xs uppercase tracking-wider">Try:</span>
              {EXAMPLE_GENES.map((gene) => (
                <button
                  key={gene.symbol}
                  type="button"
                  title={gene.note}
                  onClick={() => void handleExampleClick(gene.symbol)}
                  className="bio-seq inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-border-default bg-surface/85 px-4 py-2 text-xs font-medium text-fg-primary backdrop-blur-sm transition hover:border-border-strong hover:text-accent-lime"
                >
                  {gene.symbol}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Module cards placeholder (upgraded to bento grid in Feature 4) */}
      <section
        ref={cardsSectionRef}
        aria-labelledby="six-ways-heading"
        className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <h2 id="six-ways-heading" className="text-3xl font-bold text-fg-primary sm:text-4xl">
          Six ways to explore
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULE_CARDS.map((card, index) => (
            <article
              key={card.title}
              style={{ transitionDelay: cardsVisible ? `${index * 60}ms` : "0ms" }}
              className={`rounded-2xl border border-border-subtle bg-surface p-6 transition-all duration-500 ${
                cardsVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <h3 className="text-lg font-semibold text-fg-primary">{card.title}</h3>
              <p className="mt-1.5 text-sm text-fg-secondary">{card.description}</p>
              <p className="mt-3 text-xs text-fg-muted">{card.status}</p>
              {card.href ? (
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-lime"
                >
                  Open Alignment Studio
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
