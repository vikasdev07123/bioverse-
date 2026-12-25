export function ProteinExplorerPage({ entityId }: { entityId?: string }) {
  return (
    <section className="rounded-xl border border-border-subtle bg-surface p-6">
      <h2 className="text-xl font-semibold text-fg-primary">Protein Explorer</h2>
      <p className="mt-2 text-sm text-fg-secondary">
        {entityId ? (
          <>
            Planned protein sequence, domains, and experimental/predicted structure viewer for{" "}
            <span className="bio-seq text-accent-cyan">{entityId}</span>.
          </>
        ) : (
          "Planned protein sequence, domains, and experimental/predicted structure viewer."
        )}
      </p>
      <p className="mt-3 text-xs text-fg-muted">Arriving in Phase 3 — Protein Explorer.</p>
    </section>
  );
}
