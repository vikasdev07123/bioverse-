export function BioNetworkPage({ entityId }: { entityId?: string }) {
  return (
    <section className="rounded-xl border border-border-subtle bg-surface p-6">
      <h2 className="text-xl font-semibold text-fg-primary">Bio Network</h2>
      <p className="mt-2 text-sm text-fg-secondary">
        {entityId ? (
          <>
            Planned protein–protein interaction network powered by STRING for{" "}
            <span className="bio-seq text-accent-cyan">{entityId}</span>.
          </>
        ) : (
          "Planned protein–protein interaction network powered by STRING."
        )}
      </p>
      <p className="mt-3 text-xs text-fg-muted">Arriving in Phase 4 — Mutation Lab &amp; Bio Network.</p>
    </section>
  );
}
