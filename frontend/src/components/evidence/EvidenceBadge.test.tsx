import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EvidenceBadge } from "@/components/evidence/EvidenceBadge";

describe("EvidenceBadge", () => {
  it("renders the label and builds a safe external source link", () => {
    render(<EvidenceBadge kind="experimental" source="RCSB PDB" id="1TUP" />);

    expect(screen.getByText("Experimental")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /RCSB PDB:1TUP/i });
    expect(link).toHaveAttribute("href", "https://www.rcsb.org/structure/1TUP");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders standalone badges without a link when source/id are omitted", () => {
    render(<EvidenceBadge kind="ai-generated" />);

    expect(screen.getByText("AI-generated")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
