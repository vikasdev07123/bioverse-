import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";

describe("App shell", () => {
  it("renders the BIOVERSE wordmark, tagline, and source footer", async () => {
    render(<App />);
    expect(screen.getByText("BIOVERSE")).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: "Explore the Hidden Universe of Life" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Data from public scientific databases. Every record shows its source."),
    ).toBeInTheDocument();
  });
});
