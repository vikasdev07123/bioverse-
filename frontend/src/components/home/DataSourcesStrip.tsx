const SOURCES = ["ENSEMBL", "UNIPROT", "RCSB PDB", "ALPHAFOLD DB", "STRING", "PUBMED"] as const;

/**
 * Monochrome data-source marquee strip.
 * Pauses on hover/focus and switches to a static wrapped list under reduced motion.
 */
export function DataSourcesStrip({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section
      aria-label="Planned public data sources"
      className="border-t border-border-subtle bg-surface/40 py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="bio-seq text-center text-xs uppercase tracking-[0.18em] text-fg-muted">
          Open scientific databases, connected module by module.
        </p>

        {reducedMotion ? (
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {SOURCES.map((source) => (
              <li
                key={source}
                className="bio-seq text-sm font-medium tracking-[0.2em] text-fg-secondary"
              >
                {source}
              </li>
            ))}
          </ul>
        ) : (
          <div className="marquee-wrapper relative mt-8 overflow-hidden">
            {/* Soft edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-base to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-base to-transparent"
            />

            <div className="animate-bio-marquee flex w-max items-center gap-12">
              {[...SOURCES, ...SOURCES].map((source, idx) => (
                <span
                  key={`${source}-${idx}`}
                  aria-hidden={idx >= SOURCES.length ? true : undefined}
                  className="bio-seq whitespace-nowrap text-sm font-medium tracking-[0.22em] text-fg-muted transition-colors hover:text-accent-lime"
                >
                  {source}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
