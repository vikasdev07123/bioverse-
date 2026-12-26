import { cn } from "@/utils/cn";

interface CalloutProps {
  label: string;
  /** Direction the leader line extends from the dot toward the label. */
  align?: "left" | "right";
  tone?: "lime" | "violet";
  className?: string;
}

/**
 * Decorative annotation combining a pulsing dot, an SVG leader line, and a mono label.
 * Always aria-hidden because the underlying helix illustration is decorative.
 */
export function Callout({ label, align = "left", tone = "lime", className }: CalloutProps) {
  const strokeColor = tone === "lime" ? "#B7F34A" : "#B7A2FF";
  const dotClass = tone === "lime" ? "bg-accent-lime" : "bg-accent-violet-text";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none flex items-center gap-2",
        align === "right" ? "flex-row-reverse" : "flex-row",
        className,
      )}
    >
      <span className={cn("animate-bio-pulse-dot h-2 w-2 shrink-0 rounded-full", dotClass)} />
      <svg
        width="54"
        height="18"
        viewBox="0 0 54 18"
        fill="none"
        className={cn("shrink-0 opacity-75", align === "right" ? "scale-x-[-1]" : "")}
      >
        <path d="M0 9H34L44 2H54" stroke={strokeColor} strokeWidth="1" />
      </svg>
      <span className="bio-seq whitespace-nowrap rounded border border-border-default bg-surface/85 px-2.5 py-1 text-[10px] uppercase tracking-wider text-fg-secondary backdrop-blur-sm">
        {label}
      </span>
    </div>
  );
}
