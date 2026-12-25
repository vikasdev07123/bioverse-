import { EvidenceBadge } from "@/components/evidence/EvidenceBadge";
import { Button } from "@/components/ui/Button";
import { usePageTitle } from "@/hooks/usePageTitle";

const COLOR_TOKENS = [
  { name: "--bg-base", label: "Base Background", swatch: "bg-base" },
  { name: "--bg-surface", label: "Surface", swatch: "bg-surface" },
  { name: "--bg-surface-raised", label: "Surface Raised", swatch: "bg-surface-raised" },
  { name: "--accent-cyan", label: "Accent Cyan", swatch: "bg-accent-cyan" },
  { name: "--accent-violet", label: "Accent Violet", swatch: "bg-accent-violet" },
  { name: "--status-success", label: "Success", swatch: "bg-success" },
  { name: "--status-warning", label: "Warning", swatch: "bg-warning" },
  { name: "--status-error", label: "Error", swatch: "bg-error" },
] as const;

export default function DesignSystemPage() {
  usePageTitle("Design System (Dev)");

  return (
    <div className="space-y-10">
      <div>
        <p className="bio-seq text-xs uppercase tracking-widest text-accent-violet-text">
          Development Only
        </p>
        <h1 className="mt-1 text-3xl font-bold text-fg-primary focus:outline-none">
          BIOVERSE Design System
        </h1>
        <p className="mt-2 text-sm text-fg-secondary">
          This route only exists when <code className="bio-seq">import.meta.env.DEV</code> is true.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-fg-primary">Color tokens</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {COLOR_TOKENS.map((token) => (
            <div
              key={token.name}
              className="rounded-lg border border-border-subtle bg-surface p-3"
            >
              <div className={`h-12 w-full rounded-md border border-border-default ${token.swatch}`} />
              <p className="mt-2 text-sm font-medium text-fg-primary">{token.label}</p>
              <p className="bio-seq text-xs text-fg-muted">{token.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-fg-primary">Typography</h2>
        <div className="space-y-3 rounded-xl border border-border-subtle bg-surface p-6">
          <p className="font-display text-2xl font-bold text-fg-primary">
            Space Grotesk — Headings &amp; Display
          </p>
          <p className="text-base text-fg-secondary">
            Inter — UI body copy designed for readability on dark scientific dashboards.
          </p>
          <p className="bio-seq text-sm text-accent-cyan">
            JetBrains Mono (.bio-seq) — ENSG00000141510 · ATGGAGGAGCCGCAGTCAGATCCTAG
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-fg-primary">Buttons</h2>
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border-subtle bg-surface p-6">
          <Button variant="primary" size="sm">
            Primary sm
          </Button>
          <Button variant="primary" size="md">
            Primary md
          </Button>
          <Button variant="primary" size="lg">
            Primary lg
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-fg-primary">EvidenceBadge variants</h2>
        <div className="flex flex-wrap gap-3 rounded-xl border border-border-subtle bg-surface p-6">
          <EvidenceBadge kind="experimental" source="RCSB PDB" id="1TUP" />
          <EvidenceBadge kind="predicted" source="AlphaFold DB" id="P04637" />
          <EvidenceBadge kind="curated" source="UniProt" id="P04637" />
          <EvidenceBadge kind="unreviewed" source="Ensembl" id="ENSG00000141510" />
          <EvidenceBadge kind="ai-generated" />
        </div>
      </section>
    </div>
  );
}
