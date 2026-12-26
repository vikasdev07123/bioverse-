import { useMemo } from "react";
import { generateHelix, projectHelix } from "@/scenes/helix";

/**
 * Static v2 fallback featuring a lime-to-violet inline SVG double helix
 * built with the exact same `generateHelix` / `projectHelix` math.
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
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 360 540"
        className="absolute top-1/2 left-1/2 h-[108%] w-auto -translate-x-1/2 -translate-y-1/2 opacity-30 md:left-auto md:right-[8%] md:translate-x-0 md:opacity-85"
        fill="none"
      >
        <defs>
          <linearGradient id="helix-backbone-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9FC96B" />
            <stop offset="55%" stopColor="#67B7C2" />
            <stop offset="100%" stopColor="#9B8EC4" />
          </linearGradient>
        </defs>

        {/* Two-tone base-pair rungs meeting at the center */}
        {projected.strandA.map((a, i) => {
          const b = projected.strandB[i];
          const midX = (a.x + b.x) / 2;
          const midY = (a.y + b.y) / 2;
          const even = i % 2 === 0;
          const opacity = a.depth >= 0 ? 0.65 : 0.3;
          return (
            <g key={i} opacity={opacity}>
              <line
                x1={a.x}
                y1={a.y}
                x2={midX}
                y2={midY}
                stroke={even ? "#9FC96B" : "#9B8EC4"}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1={midX}
                y1={midY}
                x2={b.x}
                y2={b.y}
                stroke={even ? "#67B7C2" : "#9FC96B"}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          );
        })}

        {/* Smooth lime-to-violet backbones */}
        <path
          d={pathA}
          stroke="url(#helix-backbone-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={pathB}
          stroke="url(#helix-backbone-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.88"
        />
      </svg>
    </div>
  );
}
