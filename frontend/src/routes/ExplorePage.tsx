import { Link, useSearchParams } from "react-router-dom";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import { usePageTitle } from "@/hooks/usePageTitle";
import {
  detectIdentifier,
  IDENTIFIER_LABELS,
  isEntityIdentifier,
} from "@/services/identifiers";
import { buildSourceUrl } from "@/services/provenance";

const EXAMPLE_LINKS = ["TP53", "HBB", "INS"] as const;

export default function ExplorePage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const detected = query ? detectIdentifier(query) : null;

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

      {query && detected ? (
        <section className="rounded-xl border border-border-subtle bg-surface p-6">
          <h2 className="text-lg font-semibold text-fg-primary">Search query recognized</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wider text-fg-muted">Query</dt>
              <dd className="bio-seq mt-1 text-base text-accent-cyan">{query}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-fg-muted">Recognized as</dt>
              <dd className="mt-1 text-base text-fg-primary">
                {IDENTIFIER_LABELS[detected.kind]}
              </dd>
            </div>
          </dl>

          {detected.kind === "pmid" ? (
            <p className="mt-4 text-sm text-fg-secondary">
              PubMed literature records open in Research Intelligence (Phase 6). You can view this
              article directly on{" "}
              <a
                href={buildSourceUrl("PubMed", detected.value)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-cyan underline underline-offset-2"
              >
                PubMed ({detected.value})
              </a>
              .
            </p>
          ) : isEntityIdentifier(detected.kind) ? (
            <p className="mt-4 text-sm text-fg-secondary">
              This looks like a biological entity identifier.{" "}
              <Link
                to={`/gene/${encodeURIComponent(detected.value)}`}
                className="text-accent-cyan underline underline-offset-2"
              >
                Open {detected.value}
              </Link>
            </p>
          ) : (
            <p className="mt-4 text-sm text-fg-secondary">
              This query did not match a single gene symbol, Ensembl ID, UniProt accession, PDB ID,
              or PubMed ID. Try an example such as{" "}
              <Link to="/gene/TP53" className="bio-seq text-accent-cyan underline underline-offset-2">
                TP53
              </Link>
              ,{" "}
              <Link to="/gene/P04637" className="bio-seq text-accent-cyan underline underline-offset-2">
                P04637
              </Link>
              , or{" "}
              <Link to="/gene/1TUP" className="bio-seq text-accent-cyan underline underline-offset-2">
                1TUP
              </Link>
              .
            </p>
          )}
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
