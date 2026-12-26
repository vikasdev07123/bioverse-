import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";

describe("App shell", () => {
  it("renders the BIOVERSE wordmark, tagline, and source footer", async () => {
    render(<App />);
    expect(screen.getByText("BIOVERSE")).toBeInTheDocument();
    expect(
      await screen.findByRole(
        "heading",
        { name: /Explore The Hidden Universe of Life/i },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Data from public scientific databases. Every record shows its source."),
    ).toBeInTheDocument();
  });
});
