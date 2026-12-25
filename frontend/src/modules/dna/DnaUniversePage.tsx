export function DnaUniversePage({ entityId }: { entityId?: string }) {
  return (
    <section className="rounded-xl border border-border-subtle bg-surface p-6">
      <h2 className="text-xl font-semibold text-fg-primary">DNA Universe</h2>
      <p className="mt-2 text-sm text-fg-secondary">
        {entityId ? (
          <>
            Planned gene, transcript, and exon-intron explorer for{" "}
            <span className="bio-seq text-accent-cyan">{entityId}</span>.
          </>
        ) : (
          "Planned gene, transcript, and exon-intron explorer."
        )}
      </p>
      <p className="mt-3 text-xs text-fg-muted">Arriving in Phase 2 — Dashboard &amp; DNA Universe.</p>
    </section>
  );
}
