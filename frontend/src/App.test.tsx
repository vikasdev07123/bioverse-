import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";

describe("App scaffold", () => {
  it("renders the BIOVERSE title and tagline", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "BIOVERSE" })).toBeInTheDocument();
    expect(screen.getByText("Explore the Hidden Universe of Life")).toBeInTheDocument();
  });
});
