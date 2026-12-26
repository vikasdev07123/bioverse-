import { useMemo } from "react";
import { generateHelix, projectHelix } from "@/scenes/helix";

/**
 * Lightweight, zero-WebGL fallback background featuring soft radial gradients
 * and an inline SVG double helix generated with the exact same math as the 3D scene.
 */
export function StaticHelixFallback() {
  const projected = useMemo(() => {
    const helix = generateHelix({ turns: 2.5, radius: 1.15, height: 8.2, steps: 36 });
    return {
      strandA: projectHelix(helix.strandA, { scale: 48, offsetX: 180, offsetY: 270, tiltZ: -0.34 }),
      strandB: projectHelix(helix.strandB, { scale: 48, offsetX: 180, offsetY: 270, tiltZ: -0.34 }),
    };
  }, []);

  const pathA = projected.strandA
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const pathB = projected.strandB
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-base"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 65% 55% at 75% 42%, rgba(34, 211, 238, 0.14), transparent 65%), radial-gradient(ellipse 55% 48% at 25% 22%, rgba(139, 92, 246, 0.13), transparent 65%)",
      }}
    >
      <svg
        viewBox="0 0 360 540"
        className="absolute top-1/2 left-1/2 h-[110%] w-auto -translate-x-1/2 -translate-y-1/2 opacity-30 md:left-auto md:right-[6%] md:translate-x-0 md:opacity-75"
        fill="none"
      >
        {/* Base-pair rungs */}
        {projected.strandA.map((a, i) => {
          const b = projected.strandB[i];
          const color = i % 2 === 0 ? "#22d3ee" : "#8b5cf6";
          const opacity = a.depth >= 0 ? 0.55 : 0.28;
          return (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={color}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity={opacity}
            />
          );
        })}

        {/* Backbone strands */}
        <path d={pathA} stroke="#22d3ee" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
        <path d={pathB} stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />

        {/* Subtle nucleotide nodes */}
        {projected.strandA.map((p, i) => (
          <circle
            key={`a-${i}`}
            cx={p.x}
            cy={p.y}
            r={p.depth >= 0 ? 4.2 : 3}
            fill="#22d3ee"
            opacity={p.depth >= 0 ? 0.95 : 0.45}
          />
        ))}
        {projected.strandB.map((p, i) => (
          <circle
            key={`b-${i}`}
            cx={p.x}
            cy={p.y}
            r={p.depth >= 0 ? 4.2 : 3}
            fill="#a78bfa"
            opacity={p.depth >= 0 ? 0.9 : 0.45}
          />
        ))}
      </svg>
    </div>
  );
}
