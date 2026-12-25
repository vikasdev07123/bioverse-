export function MutationLabPage({ entityId }: { entityId?: string }) {
  return (
    <section className="rounded-xl border border-border-subtle bg-surface p-6">
      <h2 className="text-xl font-semibold text-fg-primary">Mutation Lab</h2>
      <p className="mt-2 text-sm text-fg-secondary">
        {entityId ? (
          <>
            Planned variant mapping and sequence-level exploration (no clinical interpretation) for{" "}
            <span className="bio-seq text-accent-cyan">{entityId}</span>.
          </>
        ) : (
          "Planned variant mapping and sequence-level exploration (no clinical interpretation)."
        )}
      </p>
      <p className="mt-3 text-xs text-fg-muted">Arriving in Phase 4 — Mutation Lab &amp; Bio Network.</p>
    </section>
  );
}
