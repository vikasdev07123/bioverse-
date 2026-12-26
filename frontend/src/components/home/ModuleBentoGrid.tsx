import { useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Pill } from "@/components/ui/Pill";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Surface } from "@/components/ui/Surface";
import { generateHelix, projectHelix } from "@/scenes/helix";

/** Mini horizontal helix illustration built with generateHelix + projectHelix. */
function DnaIllustration() {
  const pts = useMemo(() => {
    const helix = generateHelix({ turns: 2.2, radius: 0.75, height: 6.4, steps: 20 });
    return {
      a: projectHelix(helix.strandA, { scale: 26, offsetX: 110, offsetY: 50, tiltZ: -Math.PI / 2 }),
      b: projectHelix(helix.strandB, { scale: 26, offsetX: 110, offsetY: 50, tiltZ: -Math.PI / 2 }),
    };
  }, []);

  const pathA = pts.a.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const pathB = pts.b.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <svg viewBox="0 0 220 100" className="h-24 w-full" fill="none" aria-hidden="true">
      {pts.a.map((a, i) => {
        const b = pts.b[i];
        return (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={i % 2 === 0 ? "#9FC96B" : "#67B7C2"}
            strokeWidth="1.8"
            opacity={a.depth >= 0 ? 0.72 : 0.32}
          />
        );
      })}
      <path d={pathA} stroke="#9FC96B" strokeWidth="2.4" strokeLinecap="round" />
      <path d={pathB} stroke="#B9AFE0" strokeWidth="2.4" strokeLinecap="round" opacity="0.88" />
    </svg>
  );
}

/** Abstract protein ribbon (coil + beta-sheet arrows) in lime. */
function ProteinIllustration() {
  return (
    <svg viewBox="0 0 180 100" className="h-24 w-full" fill="none" aria-hidden="true">
      <path
        d="M14 68 C26 20, 44 20, 52 62 C60 88, 76 82, 86 42"
        stroke="#9FC96B"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M86 42 L116 42 L116 32 L136 50 L116 68 L116 58 L86 58 Z"
        fill="#9FC96B"
        opacity="0.16"
        stroke="#9FC96B"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M138 50 C148 50, 152 28, 166 28"
        stroke="#67B7C2"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Orange-red mutation helix with one highlighted base pair labeled "A to T". */
function MutationIllustration() {
  const pts = useMemo(() => {
    const helix = generateHelix({ turns: 1.6, radius: 0.7, height: 5.2, steps: 14 });
    return {
      a: projectHelix(helix.strandA, { scale: 26, offsetX: 90, offsetY: 50, tiltZ: -Math.PI / 2 }),
      b: projectHelix(helix.strandB, { scale: 26, offsetX: 90, offsetY: 50, tiltZ: -Math.PI / 2 }),
    };
  }, []);

  const hotIndex = 7;
  const pathA = pts.a.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const pathB = pts.b.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <div className="relative flex h-24 w-full items-center justify-center">
      <svg viewBox="0 0 180 100" className="h-24 w-full" fill="none" aria-hidden="true">
        {pts.a.map((a, i) => {
          const b = pts.b[i];
          const isHot = i === hotIndex;
          return (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={isHot ? "#F97316" : "#BC2E29"}
              strokeWidth={isHot ? 4 : 2}
              opacity={isHot ? 1 : 0.45}
            />
          );
        })}
        <path d={pathA} stroke="#E15B4F" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        <path d={pathB} stroke="#BC2E29" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        <circle
          cx={(pts.a[hotIndex].x + pts.b[hotIndex].x) / 2}
          cy={(pts.a[hotIndex].y + pts.b[hotIndex].y) / 2}
          r="9"
          stroke="#FDBA74"
          strokeWidth="1.5"
          opacity="0.8"
        />
      </svg>
      <span className="bio-seq pointer-events-none absolute right-2 bottom-1 rounded border border-orange-400/40 bg-orange-500/15 px-2 py-0.5 text-[10px] font-medium text-orange-200">
        A to T
      </span>
    </div>
  );
}

const NETWORK_NODES = [
  { x: 24, y: 30, r: 4, c: "#B7F34A" },
  { x: 52, y: 18, r: 3, c: "#B7A2FF" },
  { x: 48, y: 52, r: 5, c: "#B7F34A" },
  { x: 78, y: 34, r: 3.5, c: "#B7A2FF" },
  { x: 96, y: 60, r: 4, c: "#B7F34A" },
  { x: 122, y: 26, r: 3.5, c: "#B7F34A" },
  { x: 140, y: 52, r: 5, c: "#B7A2FF" },
  { x: 162, y: 24, r: 3, c: "#B7A2FF" },
  { x: 164, y: 72, r: 3.5, c: "#B7F34A" },
  { x: 122, y: 78, r: 3, c: "#B7A2FF" },
  { x: 74, y: 80, r: 3.5, c: "#B7F34A" },
  { x: 28, y: 74, r: 3, c: "#B7A2FF" },
  { x: 18, y: 52, r: 2.5, c: "#B7A2FF" },
  { x: 102, y: 16, r: 2.5, c: "#B7F34A" },
  { x: 66, y: 60, r: 2.5, c: "#B7A2FF" },
  { x: 150, y: 82, r: 2.5, c: "#B7A2FF" },
];

const NETWORK_EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [2, 11], [3, 5], [4, 5],
  [4, 6], [4, 10], [5, 6], [5, 7], [6, 8], [6, 9], [9, 10], [10, 11],
  [0, 12], [1, 13], [3, 14], [8, 15], [5, 13], [2, 14],
];

/** ~16-node interaction network with gentle CSS transform drift. */
function NetworkIllustration() {
  return (
    <svg viewBox="0 0 180 100" className="h-24 w-full" fill="none" aria-hidden="true">
      <g className="animate-bio-drift">
        {NETWORK_EDGES.map(([i, j], idx) => (
          <line
            key={idx}
            x1={NETWORK_NODES[i].x}
            y1={NETWORK_NODES[i].y}
            x2={NETWORK_NODES[j].x}
            y2={NETWORK_NODES[j].y}
            stroke={idx % 2 === 0 ? "#8057FF" : "#B7F34A"}
            strokeWidth="1"
            opacity="0.35"
          />
        ))}
        {NETWORK_NODES.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={n.c} opacity="0.88" />
        ))}
      </g>
    </svg>
  );
}

/** Abstract literature heatmap grid + mini bars. */
function ResearchIllustration() {
  const heat = [0.15, 0.4, 0.85, 0.3, 0.6, 0.2, 0.9, 0.5, 0.35, 0.75, 0.25, 0.55];
  const bars = [34, 58, 44, 72, 48, 66];
  return (
    <div className="flex h-24 w-full items-center gap-4" aria-hidden="true">
      <div className="grid grid-cols-4 gap-1.5">
        {heat.map((val, i) => (
          <span
            key={i}
            className="h-4 w-4 rounded-sm"
            style={{
              backgroundColor:
                i % 3 === 0
                  ? `rgba(183, 243, 74, ${val})`
                  : `rgba(128, 87, 255, ${val})`,
            }}
          />
        ))}
      </div>
      <div className="flex h-16 flex-1 items-end gap-1.5">
        {bars.map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-t-sm"
            style={{
              height: `${h}%`,
              backgroundColor: i % 2 === 0 ? "#B7F34A" : "#B7A2FF",
              opacity: 0.75,
            }}
          />
        ))}
      </div>
    </div>
  );
}

const ALIGN_TOP = ["A", "T", "G", "C", "A", "A", "G", "T", "C", "G", "A", "T"];
const ALIGN_BOT = ["A", "T", "G", "C", "T", "A", "G", "T", "C", "G", "A", "C"];
const BASE_COLOR: Record<string, string> = {
  A: "bg-accent-lime/20 text-accent-lime border-accent-lime/35",
  T: "bg-orange-500/20 text-orange-200 border-orange-400/35",
  G: "bg-accent-violet/25 text-accent-violet-text border-accent-violet/40",
  C: "bg-sky-500/20 text-sky-200 border-sky-400/35",
};

/** Pairwise sequence alignment preview using classic nucleotide colors. */
function AlignmentIllustration() {
  return (
    <div
      className="flex h-24 w-full max-w-full flex-col justify-center gap-1.5 overflow-x-auto"
      aria-hidden="true"
    >
      <div className="flex w-full min-w-0 justify-between gap-0.5 sm:gap-1">
        {ALIGN_TOP.map((base, i) => (
          <span
            key={`t-${i}`}
            className={`bio-seq flex h-6 min-w-0 flex-1 items-center justify-center rounded border text-[10px] font-semibold sm:h-7 sm:text-[11px] ${BASE_COLOR[base]}`}
          >
            {base}
          </span>
        ))}
      </div>
      <div className="flex w-full min-w-0 justify-between gap-0.5 sm:gap-1">
        {ALIGN_TOP.map((base, i) => {
          const match = base === ALIGN_BOT[i];
          return (
            <span key={`m-${i}`} className="flex h-2 min-w-0 flex-1 items-center justify-center">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  match ? "bg-accent-lime" : "bg-orange-400/80"
                }`}
              />
            </span>
          );
        })}
      </div>
      <div className="flex w-full min-w-0 justify-between gap-0.5 sm:gap-1">
        {ALIGN_BOT.map((base, i) => (
          <span
            key={`b-${i}`}
            className={`bio-seq flex h-6 min-w-0 flex-1 items-center justify-center rounded border text-[10px] font-semibold sm:h-7 sm:text-[11px] ${BASE_COLOR[base]}`}
          >
            {base}
          </span>
        ))}
      </div>
    </div>
  );
}

interface ModuleBentoItem {
  id: string;
  name: string;
  description: string;
  status: string;
  span?: string;
  highlighted?: boolean;
  href?: string;
  renderIllustration: () => React.ReactNode;
}

const BENTO_MODULES: ModuleBentoItem[] = [
  {
    id: "#01",
    name: "DNA Universe",
    description: "Inspect human genes, transcripts, exons, and raw nucleotide sequences.",
    status: "Coming soon",
    span: "lg:col-span-2",
    renderIllustration: () => <DnaIllustration />,
  },
  {
    id: "#02",
    name: "Protein Explorer",
    description: "Compare experimental PDB structures with predicted AlphaFold models.",
    status: "Coming soon",
    highlighted: true,
    renderIllustration: () => <ProteinIllustration />,
  },
  {
    id: "#03",
    name: "Mutation Lab",
    description: "Explore sequence variants without unverified clinical claims.",
    status: "Coming soon",
    renderIllustration: () => <MutationIllustration />,
  },
  {
    id: "#04",
    name: "Bio Network",
    description: "Trace protein–protein interactions and functional neighborhoods.",
    status: "Coming soon",
    renderIllustration: () => <NetworkIllustration />,
  },
  {
    id: "#05",
    name: "Research Intelligence",
    description: "Review PubMed literature with verifiable citations.",
    status: "Coming soon",
    renderIllustration: () => <ResearchIllustration />,
  },
  {
    id: "#06",
    name: "Alignment Studio",
    description: "Run interactive pairwise sequence alignments with transparent scoring.",
    status: "Available now: standalone app",
    span: "sm:col-span-2 lg:col-span-3",
    href: "https://alignment-visualizer.vercel.app",
    renderIllustration: () => <AlignmentIllustration />,
  },
];

export function ModuleBentoGrid({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion || visible) return;
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [reducedMotion, visible]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="six-ways-heading"
      className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="max-w-2xl">
        <SectionLabel>The platform</SectionLabel>
        <h2
          id="six-ways-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-fg-primary sm:text-5xl"
        >
          Six ways to{" "}
          <span className="font-serif text-[1.12em] font-normal italic text-accent-lime">
            explore
          </span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
          Six independent lenses focused on one human gene, built on open scientific databases
          with full provenance.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BENTO_MODULES.map((mod, index) => {
          const cardContent = (
            <Surface
              highlighted={mod.highlighted}
              className={`flex h-full flex-col justify-between gap-6 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent-lime/55 ${
                mod.href ? "cursor-pointer" : "cursor-default"
              } ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
              style={{ transitionDelay: visible ? `${index * 60}ms` : "0ms" }}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="bio-seq text-xs font-medium text-fg-muted">{mod.id}</span>
                <Pill tone={mod.href ? "success" : "neutral"}>{mod.status}</Pill>
              </div>

              <div className="overflow-hidden rounded-xl border border-border-subtle bg-base/60 p-4">
                {mod.renderIllustration()}
              </div>

              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide text-fg-primary">
                    {mod.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                    {mod.description}
                  </p>
                </div>
                {mod.href ? (
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent-lime/45 bg-accent-lime-soft text-accent-lime">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">Opens Alignment Studio in a new tab</span>
                  </span>
                ) : null}
              </div>
            </Surface>
          );

          if (mod.href) {
            return (
              <a
                key={mod.id}
                href={mod.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-lime ${mod.span ?? ""}`}
              >
                {cardContent}
              </a>
            );
          }

          return (
            <div key={mod.id} className={mod.span ?? ""}>
              {cardContent}
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-xs text-fg-muted">
        Illustrations are decorative. Real data arrives with each module.
      </p>
    </section>
  );
}
