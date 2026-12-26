import { describe, expect, it } from "vitest";
import { generateHelix, projectHelix } from "@/scenes/helix";

describe("generateHelix", () => {
  const params = { turns: 3, radius: 1.2, height: 8, steps: 64 };

  it("creates exactly `steps` points per strand and one rung per step", () => {
    const helix = generateHelix(params);
    expect(helix.strandA).toHaveLength(params.steps);
    expect(helix.strandB).toHaveLength(params.steps);
    expect(helix.rungs).toHaveLength(params.steps);
  });

  it("places strandA[i] and strandB[i] exactly 2 * radius apart for every step", () => {
    const helix = generateHelix(params);
    const expectedDistance = 2 * params.radius;

    for (let i = 0; i < params.steps; i++) {
      const a = helix.strandA[i];
      const b = helix.strandB[i];
      const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      expect(Math.abs(dist - expectedDistance)).toBeLessThanOrEqual(1e-9);
    }
  });

  it("starts at y = -height/2 and ends at y = +height/2", () => {
    const helix = generateHelix(params);
    expect(helix.strandA[0].y).toBe(-params.height / 2);
    expect(helix.strandA[params.steps - 1].y).toBe(params.height / 2);
    expect(helix.strandB[0].y).toBe(-params.height / 2);
    expect(helix.strandB[params.steps - 1].y).toBe(params.height / 2);
  });
});

describe("projectHelix", () => {
  it("projects 3D points into 2D points preserving length and depth", () => {
    const helix = generateHelix({ turns: 1, radius: 1, height: 4, steps: 10 });
    const projected = projectHelix(helix.strandA, { scale: 20, offsetX: 100, offsetY: 100 });
    expect(projected).toHaveLength(10);
    expect(Number.isFinite(projected[0].x)).toBe(true);
    expect(Number.isFinite(projected[0].y)).toBe(true);
    expect(projected[0].depth).toBe(helix.strandA[0].z);
  });
});
