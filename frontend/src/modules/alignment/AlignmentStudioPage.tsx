import { usePageTitle } from "@/hooks/usePageTitle";

export function AlignmentStudioPage({
  entityId,
  standalone = false,
}: {
  entityId?: string;
  standalone?: boolean;
}) {
  usePageTitle(standalone ? "Alignment Studio" : null);

  return (
    <section className="rounded-xl border border-border-subtle bg-surface p-6">
      {standalone ? (
        <h1 className="text-3xl font-bold text-fg-primary focus:outline-none">Alignment Studio</h1>
      ) : (
        <h2 className="text-xl font-semibold text-fg-primary">Alignment Studio</h2>
      )}
      <p className="mt-2 max-w-2xl text-sm text-fg-secondary">
        {entityId ? (
          <>
            Planned sequence comparison and pairwise alignment workspace for{" "}
            <span className="bio-seq text-accent-cyan">{entityId}</span>.
          </>
        ) : (
          "Planned pairwise sequence comparison workspace with clear scoring, gaps, and provenance."
        )}
      </p>
      <p className="mt-3 text-xs text-fg-muted">Arriving in Phase 5 — Alignment Studio.</p>
    </section>
  );
}
