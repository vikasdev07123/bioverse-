import { Link } from "react-router-dom";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import { usePageTitle } from "@/hooks/usePageTitle";

const EXAMPLE_GENES = [
  { symbol: "TP53", note: "Tumor protein p53" },
  { symbol: "HBB", note: "Hemoglobin subunit beta" },
  { symbol: "INS", note: "Insulin" },
] as const;

export default function HomePage() {
  usePageTitle("");

  return (
    <div className="flex flex-col items-center py-16 text-center sm:py-24">
      <p className="bio-seq rounded-full border border-border-default bg-surface px-3.5 py-1 text-xs font-medium text-accent-cyan">
        Human Genes · Open Scientific Data
      </p>

      <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-fg-primary focus:outline-none sm:text-6xl">
        Explore the Hidden Universe of Life
      </h1>

      <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg">
        BIOVERSE brings DNA, proteins, structures, variants, interaction networks, and literature
        together around one biological entity — with clear sources and evidence labels on every
        record.
      </p>

      <div className="mt-10 w-full max-w-2xl">
        <GlobalSearch size="hero" label="Search a human gene or scientific identifier" />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-fg-muted">
        <span>Try:</span>
        {EXAMPLE_GENES.map((gene) => (
          <Link
            key={gene.symbol}
            to={`/gene/${gene.symbol}`}
            title={gene.note}
            className="bio-seq rounded-full border border-border-default bg-surface px-3 py-1 text-xs font-medium text-fg-primary transition hover:border-border-strong hover:text-accent-cyan"
          >
            {gene.symbol}
          </Link>
        ))}
      </div>
    </div>
  );
}
