# Planned Data Sources

BIOVERSE v1 connects directly to public scientific databases from the browser. No API calls are implemented yet in Step 1.

| Source | Planned Use | Official Documentation | Browser access and rate limits: TO VERIFY in Step 3 |
| --- | --- | --- | --- |
| Ensembl REST | Human genes, transcripts, exons, and sequences | https://rest.ensembl.org/ | to verify |
| UniProt REST | Curated/unreviewed protein records, sequences, and annotations | https://www.uniprot.org/help/api | to verify |
| RCSB PDB | Experimental 3D macromolecular structures | https://data.rcsb.org/ | to verify |
| AlphaFold DB | Predicted 3D protein structures | https://alphafold.ebi.ac.uk/api-docs | to verify |
| STRING | Protein–protein interaction networks | https://string-db.org/help/api/ | to verify |
| PubMed / NCBI E-utilities | Scientific literature citations and abstracts | https://www.ncbi.nlm.nih.gov/books/NBK25501/ | to verify |

## Rules for Adding a Source

- Only use documented public endpoints.
- Map every returned record to a `SourceRef` with `source`, `id`, `url`, `retrievedAt`, and `evidence`.
- Never invent records, fallback summaries, or citations when a database returns empty or fails.
