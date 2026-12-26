import { EvidenceBadge } from "@/components/evidence/EvidenceBadge";
import { Button } from "@/components/ui/Button";
import { Callout } from "@/components/ui/Callout";
import { GlowRing } from "@/components/ui/GlowRing";
import { Pill } from "@/components/ui/Pill";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Surface } from "@/components/ui/Surface";
import { usePageTitle } from "@/hooks/usePageTitle";

const COLOR_TOKENS = [
  { name: "--bg-base", label: "Base Background (#101014)", swatch: "bg-base" },
  { name: "--bg-surface", label: "Surface (#16161C)", swatch: "bg-surface" },
  { name: "--bg-surface-raised", label: "Surface Raised (#1C1C24)", swatch: "bg-surface-raised" },
  { name: "--accent-lime", label: "Accent Lime (#B7F34A)", swatch: "bg-accent-lime" },
  { name: "--accent-violet", label: "Accent Violet (#8057FF)", swatch: "bg-accent-violet" },
  { name: "--accent-violet-text", label: "Violet Text (#B7A2FF)", swatch: "bg-accent-violet-text" },
  { name: "--cta-start / end", label: "Primary CTA Gradient", swatch: "cta-gradient" },
  { name: "--status-success", label: "Success", swatch: "bg-success" },
] as const;

export default function DesignSystemPage() {
  usePageTitle("Design System v2 (Dev)");

  return (
    <div className="space-y-12">
      <div>
        <SectionLabel>Development Only</SectionLabel>
        <h1 className="mt-3 text-4xl font-bold text-fg-primary focus:outline-none">
          BIOVERSE{" "}
          <span className="font-serif text-[1.12em] font-normal italic text-accent-lime">
            Design System
          </span>{" "}
          v2
        </h1>
        <p className="mt-2 text-sm text-fg-muted">
          Available only when <code className="bio-seq">import.meta.env.DEV</code> is true.
        </p>
      </div>

      <section className="space-y-4">
        <SectionLabel>Color Tokens</SectionLabel>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {COLOR_TOKENS.map((token) => (
            <Surface key={token.name} className="p-3">
              <div
                className={`h-12 w-full rounded-lg border border-border-default ${token.swatch}`}
              />
              <p className="mt-2 text-xs font-medium text-fg-primary">{token.label}</p>
              <p className="bio-seq text-[11px] text-fg-muted">{token.name}</p>
            </Surface>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <SectionLabel>Typography</SectionLabel>
        <Surface className="space-y-4 p-6">
          <p className="font-display text-3xl font-bold uppercase tracking-tight text-fg-primary">
            Space Grotesk — <span className="text-accent-lime">Display</span> Headlines
          </p>
          <p className="font-serif text-3xl italic text-fg-primary">
            Instrument Serif italic — single accent words
          </p>
          <p className="text-base text-fg-secondary">
            Inter — UI body copy built for calm readability on deep charcoal surfaces.
          </p>
          <p className="bio-seq text-sm text-accent-lime">
            JetBrains Mono (.bio-seq) — ENSG00000141510 · ATGGAGGAGCCGCAGTCAGATCCTAG
          </p>
        </Surface>
      </section>

      <section className="space-y-4">
        <SectionLabel>Buttons &amp; Pills</SectionLabel>
        <Surface className="flex flex-wrap items-center gap-3 p-6">
          <Button variant="primary">Primary Gradient</Button>
          <Button variant="secondary">Secondary Lime</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
          <Pill tone="neutral">Coming soon</Pill>
          <Pill tone="lime">Early preview</Pill>
          <Pill tone="violet">G–C pair</Pill>
          <Pill tone="success">Available now</Pill>
        </Surface>
      </section>

      <section className="space-y-4">
        <SectionLabel>Callouts &amp; GlowRing</SectionLabel>
        <Surface className="relative flex min-h-[260px] flex-col items-start justify-center gap-4 overflow-hidden p-6">
          <GlowRing className="absolute -right-24 top-1/2 -translate-y-1/2 opacity-80" />
          <Callout label="Sugar-phosphate backbone" tone="lime" />
          <Callout label="A-T pair: 2 hydrogen bonds" tone="lime" />
          <Callout label="G-C pair: 3 hydrogen bonds" tone="violet" />
        </Surface>
      </section>

      <section className="space-y-4">
        <SectionLabel>EvidenceBadge Variants</SectionLabel>
        <Surface className="flex flex-wrap gap-3 p-6">
          <EvidenceBadge kind="experimental" source="RCSB PDB" id="1TUP" />
          <EvidenceBadge kind="predicted" source="AlphaFold DB" id="P04637" />
          <EvidenceBadge kind="curated" source="UniProt" id="P04637" />
          <EvidenceBadge kind="unreviewed" source="Ensembl" id="ENSG00000141510" />
          <EvidenceBadge kind="ai-generated" />
        </Surface>
      </section>
    </div>
  );
}
