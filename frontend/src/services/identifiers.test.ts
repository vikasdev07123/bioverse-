import { describe, expect, it } from "vitest";
import { detectIdentifier } from "@/services/identifiers";

describe("detectIdentifier", () => {
  it("detects gene symbols regardless of case or surrounding whitespace", () => {
    expect(detectIdentifier("TP53")).toEqual({ kind: "gene-symbol", value: "TP53" });
    expect(detectIdentifier("tp53")).toEqual({ kind: "gene-symbol", value: "TP53" });
    expect(detectIdentifier("  hbb  ")).toEqual({ kind: "gene-symbol", value: "HBB" });
  });

  it("detects Ensembl gene, transcript, and protein IDs with optional versions", () => {
    expect(detectIdentifier("ENSG00000141510")).toEqual({
      kind: "ensembl-gene",
      value: "ENSG00000141510",
    });
    expect(detectIdentifier("ENSG00000141510.14")).toEqual({
      kind: "ensembl-gene",
      value: "ENSG00000141510.14",
    });
    expect(detectIdentifier("ENST00000269305")).toEqual({
      kind: "ensembl-transcript",
      value: "ENST00000269305",
    });
    expect(detectIdentifier("ENSP00000269305")).toEqual({
      kind: "ensembl-protein",
      value: "ENSP00000269305",
    });
  });

  it("detects UniProt accessions (6-char and 10-char official formats)", () => {
    expect(detectIdentifier("P04637")).toEqual({ kind: "uniprot", value: "P04637" });
    expect(detectIdentifier("A0A024R161")).toEqual({ kind: "uniprot", value: "A0A024R161" });
  });

  it("detects PDB IDs and PMIDs", () => {
    expect(detectIdentifier("1TUP")).toEqual({ kind: "pdb", value: "1TUP" });
    expect(detectIdentifier("12345678")).toEqual({ kind: "pmid", value: "12345678" });
  });

  it("returns unknown for empty strings or inputs with internal spaces", () => {
    expect(detectIdentifier("TP 53")).toEqual({ kind: "unknown", value: "TP 53" });
    expect(detectIdentifier("")).toEqual({ kind: "unknown", value: "" });
    expect(detectIdentifier("   ")).toEqual({ kind: "unknown", value: "" });
  });

  it("does not misclassify AKT1 as UniProt or PDB", () => {
    expect(detectIdentifier("AKT1")).toEqual({ kind: "gene-symbol", value: "AKT1" });
  });
});
