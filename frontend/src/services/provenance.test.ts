import { describe, expect, it } from "vitest";
import { buildSourceUrl, createSourceRef } from "@/services/provenance";

describe("buildSourceUrl", () => {
  it("builds exact URLs for UniProt, RCSB PDB, Ensembl, AlphaFold DB, and PubMed", () => {
    expect(buildSourceUrl("UniProt", "P04637")).toBe(
      "https://www.uniprot.org/uniprotkb/P04637/entry",
    );
    expect(buildSourceUrl("RCSB PDB", "1TUP")).toBe("https://www.rcsb.org/structure/1TUP");
    expect(buildSourceUrl("Ensembl", "ENSG00000141510")).toBe(
      "https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=ENSG00000141510",
    );
    expect(buildSourceUrl("AlphaFold DB", "P04637")).toBe(
      "https://alphafold.ebi.ac.uk/entry/P04637",
    );
    expect(buildSourceUrl("PubMed", "12345678")).toBe("https://pubmed.ncbi.nlm.nih.gov/12345678/");
  });

  it("throws a clear error for unsupported source combinations or empty IDs", () => {
    expect(() => buildSourceUrl("STRING", "TP53")).toThrow(/Unsupported source URL/i);
    expect(() => buildSourceUrl("NCBI", "7157")).toThrow(/Unsupported source URL/i);
    expect(() => buildSourceUrl("UniProt", "  ")).toThrow(/empty/i);
  });
});

describe("createSourceRef", () => {
  it("fills url and retrievedAt automatically", () => {
    const ref = createSourceRef({
      source: "UniProt",
      id: "P04637",
      evidence: "curated",
      version: "2026_01",
      retrievedAt: "2026-12-25T02:00:00.000Z",
    });

    expect(ref).toEqual({
      source: "UniProt",
      id: "P04637",
      url: "https://www.uniprot.org/uniprotkb/P04637/entry",
      evidence: "curated",
      version: "2026_01",
      retrievedAt: "2026-12-25T02:00:00.000Z",
    });
  });
});
