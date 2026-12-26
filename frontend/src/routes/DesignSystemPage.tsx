import { EvidenceBadge } from "@/components/evidence/EvidenceBadge";
import { Button } from "@/components/ui/Button";
import { Callout } from "@/components/ui/Callout";
import { Pill } from "@/components/ui/Pill";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Surface } from "@/components/ui/Surface";
import { usePageTitle } from "@/hooks/usePageTitle";

const COLOR_TOKENS = [
  { name: "--bg-base", label: "Midnight Base (#0C1110)", swatch: "bg-base" },
  { name: "--bg-surface", label: "Surface (#121917)", swatch: "bg-surface" },
  { name: "--bg-surface-raised", label: "Raised (#18211E)", swatch: "bg-surface-raised" },
  { name: "--accent-lime", label: "Muted Lime (#9FC96B)", swatch: "bg-accent-lime" },
  { name: "--accent-violet", label: "Lavender (#9B8EC4)", swatch: "bg-accent-violet" },
  { name: "--accent-violet-text", label: "Lavender Text (#B9AFE0)", swatch: "bg-accent-violet-text" },
  { name: "--accent-cyan", label: "Restrained Cyan (#67B7C2)", swatch: "bg-accent-cyan" },
  { name: "--status-success", label: "Success (#68C48D)", swatch: "bg-success" },
] as const;

export default function DesignSystemPage() {
  usePageTitle("Design System (Dev)");

  return (
    <div className="space-y-12">
      <div>
        <SectionLabel>Design System</SectionLabel>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-fg-primary focus:outline-none">
          BIOVERSE Scientific Tokens
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-fg-secondary">
          Calm midnight-green charcoal surfaces with muted lime primary, subtle lavender secondary,
          and restrained cyan accent. Available only when{" "}
          <code className="bio-seq">import.meta.env.DEV</code> is true.
        </p>
      </div>

      <section className="space-y-4">
        <SectionLabel>Color Palette</SectionLabel>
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
          <p className="font-display text-3xl font-semibold tracking-tight text-fg-primary">
            Space Grotesk — Scientific Headings &amp; Titles
          </p>
          <p className="text-base text-fg-secondary">
            Inter — Clean UI copy optimized for dense biological records and documentation.
          </p>
          <p className="bio-seq text-sm text-accent-cyan">
            JetBrains Mono (.bio-seq) — ENSG00000141510 · ATGGAGGAGCCGCAGTCAGATCCTAG
          </p>
        </Surface>
      </section>

      <section className="space-y-4">
        <SectionLabel>Buttons &amp; Status Pills</SectionLabel>
        <Surface className="flex flex-wrap items-center gap-3 p-6">
          <Button variant="primary">Explore BIOVERSE</Button>
          <Button variant="secondary">Discover the platform</Button>
          <Button variant="ghost">Secondary link</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
          <Pill tone="neutral">Coming soon</Pill>
          <Pill tone="lime">Primary</Pill>
          <Pill tone="violet">Lavender</Pill>
          <Pill tone="cyan">Cyan</Pill>
          <Pill tone="success">Available</Pill>
        </Surface>
      </section>

      <section className="space-y-4">
        <SectionLabel>Callouts</SectionLabel>
        <Surface className="flex flex-wrap gap-6 p-6">
          <Callout label="Sugar-phosphate backbone" tone="lime" />
          <Callout label="A-T pair: 2 H-bonds" tone="lime" />
          <Callout label="G-C pair: 3 H-bonds" tone="violet" />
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
