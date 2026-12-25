import { usePageTitle } from "@/hooks/usePageTitle";

export default function AboutPage() {
  usePageTitle("About");

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-fg-primary focus:outline-none">
          Methods &amp; Sources
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
          BIOVERSE is a frontend-only bioinformatics exploration platform focused on human genes.
          Every record will clearly cite its public scientific source, identifier, and evidence
          category — experimental, predicted, curated, unreviewed, or AI-generated.
        </p>
      </div>

      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <h2 className="text-lg font-semibold text-fg-primary">Planned public databases</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-fg-secondary">
          <li>Ensembl (genes, transcripts, sequences)</li>
          <li>UniProt (protein records and annotations)</li>
          <li>RCSB PDB (experimental 3D structures)</li>
          <li>AlphaFold DB (predicted 3D structures)</li>
          <li>STRING (protein–protein interactions)</li>
          <li>PubMed &amp; NCBI (literature and gene references)</li>
        </ul>
      </section>

      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <h2 className="text-lg font-semibold text-fg-primary">Scientific guardrails</h2>
        <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
          BIOVERSE is strictly for education and research exploration. It does not provide clinical
          interpretation, medical advice, or invented references.
        </p>
      </section>
    </div>
  );
}
