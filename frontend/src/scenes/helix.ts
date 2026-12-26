export interface Point3D {
  x: number;
  y: number;
  z: number;
}

export interface Point2D {
  x: number;
  y: number;
  /** Depth value (larger = closer to viewer) used to dim back-side points in SVG. */
  depth: number;
}

export interface HelixParams {
  /** Number of complete 360° twists along the helix. */
  turns: number;
  /** Distance from the central axis to each backbone strand. */
  radius: number;
  /** Total vertical height from bottom (-height/2) to top (+height/2). */
  height: number;
  /** Number of sampled points (and base-pair rungs) along each strand. */
  steps: number;
}

export interface HelixRung {
  a: Point3D;
  b: Point3D;
}

export interface HelixData {
  strandA: Point3D[];
  strandB: Point3D[];
  rungs: HelixRung[];
}

/**
 * Generates coordinates for a procedural DNA double helix.
 *
 * Think of a spiral staircase:
 * - `cos(t)` and `sin(t)` trace a circle around the Y axis (x, z).
 * - Adding `PI` (180°) places strand B directly opposite strand A.
 * - `y` rises linearly from `-height / 2` to `+height / 2`.
 */
export function generateHelix({ turns, radius, height, steps }: HelixParams): HelixData {
  const strandA: Point3D[] = [];
  const strandB: Point3D[] = [];
  const rungs: HelixRung[] = [];

  for (let i = 0; i < steps; i++) {
    const progress = steps > 1 ? i / (steps - 1) : 0;
    const t = progress * turns * 2 * Math.PI;
    const y = (progress - 0.5) * height;

    const a: Point3D = {
      x: radius * Math.cos(t),
      y,
      z: radius * Math.sin(t),
    };

    const b: Point3D = {
      x: radius * Math.cos(t + Math.PI),
      y,
      z: radius * Math.sin(t + Math.PI),
    };

    strandA.push(a);
    strandB.push(b);
    rungs.push({ a, b });
  }

  return { strandA, strandB, rungs };
}

export interface ProjectionOptions {
  /** Horizontal scale factor in SVG units. */
  scale?: number;
  /** Center X in SVG coordinates. */
  offsetX?: number;
  /** Center Y in SVG coordinates. */
  offsetY?: number;
  /** Diagonal tilt around the Z axis in radians. */
  tiltZ?: number;
}

/**
 * Projects 3D helix points onto a 2D plane using simple orthographic projection.
 * Used by the static SVG fallback when WebGL is unavailable or effects are reduced.
 */
export function projectHelix(
  points: Point3D[],
  { scale = 52, offsetX = 160, offsetY = 260, tiltZ = -0.35 }: ProjectionOptions = {},
): Point2D[] {
  const cosTilt = Math.cos(tiltZ);
  const sinTilt = Math.sin(tiltZ);

  return points.map((p) => {
    // Rotate slightly in the XY plane so the SVG helix mirrors the tilted 3D helix.
    const rx = p.x * cosTilt - p.y * sinTilt;
    const ry = p.x * sinTilt + p.y * cosTilt;

    return {
      x: offsetX + rx * scale,
      y: offsetY - ry * scale,
      depth: p.z,
    };
  });
}
