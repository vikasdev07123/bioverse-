import type { HTMLAttributes, PointerEvent, ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Enables a subtle pointer-following radial tint on fine pointers. */
  spotlight?: boolean;
  /** Highlights the card border softly in primary muted lime. */
  highlighted?: boolean;
}

/**
 * Clean scientific SaaS card surface with a 1px border, subtle elevation,
 * and optional pointer-following spotlight driven by CSS variables `--mx`/`--my`.
 */
export function Surface({
  children,
  spotlight = false,
  highlighted = false,
  className,
  onPointerMove,
  ...props
}: SurfaceProps) {
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    onPointerMove?.(event);
    if (!spotlight || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn(
        "card-shadow relative overflow-hidden rounded-xl border bg-surface",
        highlighted ? "border-accent-lime/40" : "border-border-subtle",
        spotlight ? "surface-spotlight" : "",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
