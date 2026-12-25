import type { DetectedIdentifier, IdentifierKind } from "@/types";

// Official identifier patterns, checked from most specific to most general.
const ENSEMBL_GENE_RE = /^ENSG\d{11}(\.\d+)?$/;
const ENSEMBL_TRANSCRIPT_RE = /^ENST\d{11}(\.\d+)?$/;
const ENSEMBL_PROTEIN_RE = /^ENSP\d{11}(\.\d+)?$/;
const UNIPROT_RE = /^([OPQ][0-9][A-Z0-9]{3}[0-9]|[A-NR-Z][0-9]([A-Z][A-Z0-9]{2}[0-9]){1,2})$/;
const PDB_RE = /^[0-9][A-Z0-9]{3}$/;
const PMID_RE = /^\d+$/;
const GENE_SYMBOL_RE = /^[A-Z0-9-]+$/;

/** Human-readable labels for displaying detected identifier types in the UI. */
export const IDENTIFIER_LABELS: Record<IdentifierKind, string> = {
  "ensembl-gene": "Ensembl Gene ID",
  "ensembl-transcript": "Ensembl Transcript ID",
  "ensembl-protein": "Ensembl Protein ID",
  uniprot: "UniProt Accession",
  pdb: "RCSB PDB ID",
  pmid: "PubMed ID (PMID)",
  "gene-symbol": "Gene Symbol",
  unknown: "Unrecognized Query",
};

/**
 * Classifies a user's search input into a known scientific identifier kind.
 *
 * Order matters: specific database patterns (Ensembl, UniProt, PDB, PMID)
 * are tested before the broader gene-symbol fallback.
 */
export function detectIdentifier(query: string): DetectedIdentifier {
  const value = query.trim().toUpperCase();

  // Empty strings or inputs with internal whitespace cannot be a single ID.
  if (!value || /\s/.test(value)) {
    return { kind: "unknown", value };
  }

  if (ENSEMBL_GENE_RE.test(value)) {
    return { kind: "ensembl-gene", value };
  }
  if (ENSEMBL_TRANSCRIPT_RE.test(value)) {
    return { kind: "ensembl-transcript", value };
  }
  if (ENSEMBL_PROTEIN_RE.test(value)) {
    return { kind: "ensembl-protein", value };
  }
  if (UNIPROT_RE.test(value)) {
    return { kind: "uniprot", value };
  }
  if (PDB_RE.test(value)) {
    return { kind: "pdb", value };
  }
  if (PMID_RE.test(value)) {
    return { kind: "pmid", value };
  }
  if (GENE_SYMBOL_RE.test(value)) {
    return { kind: "gene-symbol", value };
  }

  return { kind: "unknown", value };
}

/**
 * Returns true when an identifier can open the unified `/gene/:id` entity page.
 * PMIDs and unrecognized queries are routed to `/explore` instead.
 */
export function isEntityIdentifier(kind: IdentifierKind): boolean {
  return (
    kind === "gene-symbol" ||
    kind === "ensembl-gene" ||
    kind === "ensembl-transcript" ||
    kind === "ensembl-protein" ||
    kind === "uniprot" ||
    kind === "pdb"
  );
}
