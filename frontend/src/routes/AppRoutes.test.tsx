import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppShell } from "@/components/layout/AppShell";
import { AppRoutes } from "@/routes/AppRoutes";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppShell>
        <AppRoutes />
      </AppShell>
    </MemoryRouter>,
  );
}

describe("AppRoutes", () => {
  it("renders the expected heading for /, /gene/TP53, /alignment, /about, and 404", async () => {
    const home = renderAt("/");
    expect(
      await screen.findByRole(
        "heading",
        { name: /Explore The Hidden Universe of Life/i },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    home.unmount();

    const gene = renderAt("/gene/TP53");
    expect(
      await screen.findByRole("heading", { name: "TP53", level: 1 }, { timeout: 4000 }),
    ).toBeInTheDocument();
    expect(screen.getByRole("tablist", { name: "Entity modules" })).toBeInTheDocument();
    gene.unmount();

    const alignment = renderAt("/alignment");
    expect(
      await screen.findByRole("heading", { name: "Alignment Studio", level: 1 }, { timeout: 5000 }),
    ).toBeInTheDocument();
    alignment.unmount();

    const about = renderAt("/about");
    expect(
      await screen.findByRole("heading", { name: "Methods & Sources", level: 1 }, { timeout: 5000 }),
    ).toBeInTheDocument();
    about.unmount();

    const notFound = renderAt("/does-not-exist");
    expect(
      await screen.findByRole("heading", { name: "Page not found", level: 1 }, { timeout: 5000 }),
    ).toBeInTheDocument();
    notFound.unmount();
  }, 15000);

  it("navigates to /gene/TP53 when searching TP53", async () => {
    const user = userEvent.setup();
    renderAt("/");

    const input = await screen.findByLabelText("Search a human gene or scientific identifier");
    await screen.findByRole("heading", { name: /Explore The Hidden Universe of Life/i });
    fireEvent.change(input, { target: { value: "TP53" } });
    await user.click(screen.getByRole("button", { name: "Begin Exploration" }));

    expect(
      await screen.findByRole("heading", { name: "TP53", level: 1 }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getByText("Gene Symbol")).toBeInTheDocument();
  }, 15000);

  it("navigates to /explore when searching a PMID (12345678)", async () => {
    const user = userEvent.setup();
    renderAt("/");

    const input = await screen.findByLabelText("Search a human gene or scientific identifier");
    await screen.findByRole("heading", { name: /Explore The Hidden Universe of Life/i });
    fireEvent.change(input, { target: { value: "12345678" } });
    await user.click(screen.getByRole("button", { name: "Begin Exploration" }));

    expect(
      await screen.findByRole("heading", { name: "Explore", level: 1 }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getByText("PubMed ID (PMID)")).toBeInTheDocument();
    expect(screen.getByText("12345678")).toBeInTheDocument();
  }, 15000);
});
