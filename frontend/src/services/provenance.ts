import type { EvidenceKind, SourceName, SourceRef } from "@/types";

/**
 * Builds the public web page URL for a scientific database record.
 * Throws a clear error when the source/ID combination is not yet supported.
 */
export function buildSourceUrl(source: SourceName, id: string): string {
  const cleanId = id.trim();
  if (!cleanId) {
    throw new Error(`Cannot build source URL for "${source}": identifier is empty.`);
  }

  switch (source) {
    case "UniProt":
      return `https://www.uniprot.org/uniprotkb/${encodeURIComponent(cleanId)}/entry`;
    case "Ensembl":
      return `https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=${encodeURIComponent(cleanId)}`;
    case "RCSB PDB":
      return `https://www.rcsb.org/structure/${encodeURIComponent(cleanId)}`;
    case "AlphaFold DB":
      return `https://alphafold.ebi.ac.uk/entry/${encodeURIComponent(cleanId)}`;
    case "PubMed":
      return `https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(cleanId)}/`;
    default:
      throw new Error(
        `Unsupported source URL combination: source "${source}" with id "${cleanId}".`,
      );
  }
}

export interface CreateSourceRefInput {
  source: SourceName;
  id: string;
  evidence: EvidenceKind;
  version?: string;
  /** Optional override for deterministic tests; defaults to current ISO timestamp. */
  retrievedAt?: string;
}

/**
 * Creates a complete `SourceRef` provenance object with its public URL
 * and ISO-8601 retrieval timestamp filled in automatically.
 */
export function createSourceRef({
  source,
  id,
  evidence,
  version,
  retrievedAt = new Date().toISOString(),
}: CreateSourceRefInput): SourceRef {
  const cleanId = id.trim();
  return {
    source,
    id: cleanId,
    url: buildSourceUrl(source, cleanId),
    retrievedAt,
    evidence,
    ...(version ? { version } : {}),
  };
}
