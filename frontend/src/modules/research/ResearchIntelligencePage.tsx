export function ResearchIntelligencePage({ entityId }: { entityId?: string }) {
  return (
    <section className="rounded-xl border border-border-subtle bg-surface p-6">
      <h2 className="text-xl font-semibold text-fg-primary">Research Intelligence</h2>
      <p className="mt-2 text-sm text-fg-secondary">
        {entityId ? (
          <>
            Planned PubMed and NCBI literature synthesis with traceable citations for{" "}
            <span className="bio-seq text-accent-cyan">{entityId}</span>.
          </>
        ) : (
          "Planned PubMed and NCBI literature synthesis with traceable citations."
        )}
      </p>
      <p className="mt-3 text-xs text-fg-muted">
        Arriving in Phase 6 — Research Intelligence (never invents references).
      </p>
    </section>
  );
}
