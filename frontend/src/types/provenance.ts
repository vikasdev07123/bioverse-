export type EvidenceKind = "experimental" | "predicted" | "curated" | "unreviewed" | "ai-generated";

export type SourceName =
  | "Ensembl"
  | "UniProt"
  | "RCSB PDB"
  | "AlphaFold DB"
  | "STRING"
  | "PubMed"
  | "NCBI";

export interface SourceRef {
  source: SourceName;
  id: string;
  url: string;
  /** ISO-8601 timestamp recorded when the data was fetched or referenced. */
  retrievedAt: string;
  version?: string;
  evidence: EvidenceKind;
}

export type IdentifierKind =
  | "ensembl-gene"
  | "ensembl-transcript"
  | "ensembl-protein"
  | "uniprot"
  | "pdb"
  | "pmid"
  | "gene-symbol"
  | "unknown";

export interface DetectedIdentifier {
  kind: IdentifierKind;
  value: string;
}
