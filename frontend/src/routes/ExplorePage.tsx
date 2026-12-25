import { Link, useSearchParams } from "react-router-dom";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import { usePageTitle } from "@/hooks/usePageTitle";

const EXAMPLE_LINKS = ["TP53", "HBB", "INS"] as const;

export default function ExplorePage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";

  usePageTitle(query ? `Explore: ${query}` : "Explore");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-fg-primary focus:outline-none">Explore</h1>
        <p className="mt-2 max-w-2xl text-sm text-fg-secondary">
          Search by human gene symbol, Ensembl ID, UniProt accession, PDB ID, or PubMed ID.
        </p>
      </div>

      <GlobalSearch size="hero" initialValue={query} className="max-w-2xl" />

      {query ? (
        <section className="rounded-xl border border-border-subtle bg-surface p-6">
          <h2 className="text-lg font-semibold text-fg-primary">Search query received</h2>
          <p className="mt-2 text-sm text-fg-secondary">
            You searched for: <span className="bio-seq text-accent-cyan">{query}</span>
          </p>
          <p className="mt-3 text-xs text-fg-muted">
            Identifier detection and live public database queries arrive in later steps.
          </p>
        </section>
      ) : (
        <section className="rounded-xl border border-border-subtle bg-surface p-6">
          <h2 className="text-lg font-semibold text-fg-primary">Example human genes</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {EXAMPLE_LINKS.map((symbol) => (
              <Link
                key={symbol}
                to={`/gene/${symbol}`}
                className="bio-seq rounded-md border border-border-default bg-surface-raised px-3 py-1.5 text-sm text-fg-primary transition hover:border-border-strong hover:text-accent-cyan"
              >
                {symbol}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
