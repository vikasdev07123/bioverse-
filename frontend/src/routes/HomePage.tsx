import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ArrowRight, Compass, Cpu, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { DataSourcesStrip } from "@/components/home/DataSourcesStrip";
import { ModuleBentoGrid } from "@/components/home/ModuleBentoGrid";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import { Pill } from "@/components/ui/Pill";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Surface } from "@/components/ui/Surface";
import { usePageTitle } from "@/hooks/usePageTitle";
import { detectWebGLSupport, useReducedEffects } from "@/hooks/useReducedEffects";
import { chooseQualityTier } from "@/scenes/quality";
import { SceneErrorBoundary } from "@/scenes/SceneErrorBoundary";
import { StaticHelixFallback } from "@/scenes/StaticHelixFallback";
import { useSceneStore } from "@/stores/sceneStore";

// Lazy-load the 3D scene so Three.js never blocks first paint or the main JS budget.
const LandingScene = lazy(() => import("@/scenes/LandingScene"));

const EXAMPLE_GENES = [
  { symbol: "TP53", note: "Tumor protein p53" },
  { symbol: "HBB", note: "Hemoglobin subunit beta" },
  { symbol: "INS", note: "Insulin" },
] as const;

const UNIVERSE_LAYERS = [
  {
    step: "01",
    title: "Sequence & Genomic Context",
    body: "Start with any human gene symbol or Ensembl identifier and inspect transcripts, exons, and nucleotide coordinates.",
    tone: "text-accent-lime",
  },
  {
    step: "02",
    title: "Structure & Molecular Form",
    body: "Bridge sequence records to UniProt annotations, experimental RCSB PDB structures, and predicted AlphaFold models.",
    tone: "text-accent-cyan",
  },
  {
    step: "03",
    title: "Networks & Scientific Evidence",
    body: "Follow protein interactions and published PubMed literature while keeping every evidence type clearly labeled.",
    tone: "text-accent-violet-text",
  },
] as const;

const CAPABILITIES = [
  {
    title: "Unified Identifier Detection",
    description:
      "Distinguishes gene symbols, Ensembl IDs (ENSG/ENST/ENSP), UniProt accessions, PDB IDs, and PMIDs directly in the browser.",
    Icon: Compass,
  },
  {
    title: "Transparent Source Provenance",
    description:
      "Every data reference carries its database name, identifier, public URL, retrieval timestamp, and evidence category.",
    Icon: ShieldCheck,
  },
  {
    title: "Modular Entity Architecture",
    description:
      "Six independent lenses share one consistent URL structure and keyboard-accessible tab shell around a single biological entity.",
    Icon: Layers,
  },
  {
    title: "Adaptive Performance",
    description:
      "Lazy-loaded procedural 3D automatically steps down quality on modest laptops and falls back cleanly to static vector geometry.",
    Icon: Cpu,
  },
] as const;

const LIVE_FEATURES = [
  {
    label: "Live now",
    tone: "success" as const,
    title: "Identifier Detection & Routing",
    detail: "Automatically classifies searches and routes entities to /gene/:id or PMIDs to /explore.",
  },
  {
    label: "Live now",
    tone: "success" as const,
    title: "Multi-Tab Entity Workspace",
    detail: "Six URL-synced, arrow-key accessible tabs prepared for DNA, Protein, Mutation, Network, Alignment, and Literature.",
  },
  {
    label: "Live now",
    tone: "success" as const,
    title: "Evidence & Provenance Badges",
    detail: "Accessible icon + text pills separating experimental, predicted, curated, unreviewed, and AI-generated records.",
  },
  {
    label: "External app",
    tone: "cyan" as const,
    title: "Standalone Alignment Studio",
    detail: "Launch the live interactive pairwise sequence alignment app directly from the platform.",
  },
] as const;

export default function HomePage() {
  usePageTitle("");

  const heroContentRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const { reducedMotion, userReduced, toggleUserReduced } = useReducedEffects();
  const [webglAvailable] = useState<boolean>(detectWebGLSupport);
  const [shouldLoadScene, setShouldLoadScene] = useState(false);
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
        y: 12,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform",
      });
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div className="w-full overflow-x-hidden">
      {/* Camera dive fade overlay */}
      {overlayOpacity > 0 ? (
        <div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none fixed inset-0 z-50 bg-base"
        />
      ) : null}

      {/* Hero section */}
      <section className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-base pt-16">
        {/* Background interactive 3D DNA helix or static SVG fallback */}
        {qualityTier !== "off" && shouldLoadScene ? (
          <SceneErrorBoundary fallback={<StaticHelixFallback />}>
            <Suspense fallback={<StaticHelixFallback />}>
              <LandingScene />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          <StaticHelixFallback />
        )}

        {/* Restrained directional scrim for guaranteed text legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-base via-base/88 to-base/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base via-transparent to-base/45"
        />

        {/* Reduce effects toggle */}
        <button
          type="button"
          aria-pressed={userReduced}
          onClick={toggleUserReduced}
          className="absolute right-4 bottom-4 z-20 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 rounded-lg border border-border-default bg-surface/85 px-3.5 py-2 text-xs font-medium text-fg-secondary backdrop-blur-sm transition hover:border-border-strong hover:text-fg-primary sm:right-6 sm:bottom-6"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent-lime" aria-hidden="true" />
          <span>{userReduced ? "Effects reduced" : "Reduce effects"}</span>
        </button>

        {/* Foreground content */}
        <div
          ref={heroContentRef}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl">
            <div data-hero-item className="flex flex-wrap items-center gap-2.5">
              <Pill tone="lime">Open Science Platform</Pill>
              <span className="text-xs text-fg-muted">Human genes · Public databases</span>
            </div>

            <h1
              data-hero-item
              className="mt-6 font-display text-[clamp(2.25rem,6vw,4.75rem)] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-fg-primary focus:outline-none"
            >
              Explore the <span className="text-accent-lime">Code</span> of Life.
            </h1>

            <p
              data-hero-item
              className="mt-5 max-w-xl text-base leading-relaxed text-fg-secondary sm:text-lg"
            >
              A unified bioinformatics workspace connecting human genes, protein structures,
              variants, interaction networks, and literature — with clear provenance on every
              record.
            </p>

            {/* Primary & Secondary CTAs */}
            <div data-hero-item className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/explore"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-accent-lime px-6 py-2.5 text-sm font-semibold text-on-lime transition hover:bg-accent-lime-hover"
              >
                <span>Explore BIOVERSE</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#universe-section"
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-border-default bg-surface/80 px-6 py-2.5 text-sm font-medium text-fg-primary transition hover:border-border-strong hover:bg-surface-raised"
              >
                Discover the platform
              </a>
            </div>

            {/* Direct identifier search */}
            <div data-hero-item className="mt-8 w-full max-w-xl">
              <GlobalSearch
                size="hero"
                label="Search a human gene or scientific identifier"
                buttonLabel="Open record"
                onBeforeNavigate={runDiveBeforeNavigate}
              />
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
                <span className="bio-seq uppercase tracking-wider">Quick lookup:</span>
                {EXAMPLE_GENES.map((gene) => (
                  <button
                    key={gene.symbol}
                    type="button"
                    title={gene.note}
                    onClick={() => void handleExampleClick(gene.symbol)}
                    className="bio-seq inline-flex min-h-[44px] cursor-pointer items-center rounded-md border border-border-subtle bg-surface/75 px-3 py-1.5 text-xs font-medium text-fg-secondary transition hover:border-border-strong hover:text-accent-lime"
                  >
                    {gene.symbol}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduce the Bioinformatics Universe */}
      <section
        id="universe-section"
        aria-labelledby="universe-heading"
        className="border-t border-border-subtle bg-surface/30"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionLabel>The Bioinformatics Universe</SectionLabel>
            <h2
              id="universe-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-fg-primary sm:text-4xl"
            >
              One biological entity, examined across every scale
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
              BIOVERSE replaces fragmented database tabs with a structured workflow that links
              genomic sequences, molecular structures, and published evidence together.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {UNIVERSE_LAYERS.map((layer) => (
              <Surface key={layer.step} className="p-6">
                <span className={`bio-seq text-xs font-semibold ${layer.tone}`}>{layer.step}</span>
                <h3 className="mt-3 text-lg font-semibold text-fg-primary">{layer.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{layer.body}</p>
              </Surface>
            ))}
          </div>
        </div>
      </section>

      {/* Six scientific modules */}
      <ModuleBentoGrid reducedMotion={reducedMotion} />

      {/* Scientific capabilities section */}
      <section
        aria-labelledby="capabilities-heading"
        className="border-t border-border-subtle bg-surface/30"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionLabel>Scientific Capabilities</SectionLabel>
            <h2
              id="capabilities-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-fg-primary sm:text-4xl"
            >
              Built for scientific rigor, not guesswork
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {CAPABILITIES.map(({ title, description, Icon }) => (
              <Surface key={title} className="flex gap-4 p-6">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-default bg-surface-raised text-accent-cyan">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-fg-primary">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                    {description}
                  </p>
                </div>
              </Surface>
            ))}
          </div>
        </div>
      </section>

      {/* Real platform features currently active */}
      <section aria-labelledby="features-heading" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <SectionLabel>Platform Status</SectionLabel>
          <h2
            id="features-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-fg-primary sm:text-4xl"
          >
            What works in BIOVERSE today
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
            Every feature listed below is implemented and tested. Live database API integrations
            are introduced module by module without placeholder fabrication.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {LIVE_FEATURES.map((item) => (
            <Surface key={item.title} className="p-6">
              <Pill tone={item.tone}>{item.label}</Pill>
              <h3 className="mt-3 text-base font-semibold text-fg-primary">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">{item.detail}</p>
            </Surface>
          ))}
        </div>
      </section>

      <DataSourcesStrip reducedMotion={reducedMotion} />
    </div>
  );
}
