import type { HTMLAttributes, PointerEvent, ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Enables the pointer-following lime spotlight gradient on fine pointers. */
  spotlight?: boolean;
  /** Highlights the card border in lime (used for featured cards). */
  highlighted?: boolean;
}

/**
 * Elevated card surface with a crisp 1px border and an optional pointer-following
 * radial spotlight driven by CSS variables `--mx` and `--my`.
 */
export function Surface({
  children,
  spotlight = true,
  highlighted = false,
  className,
  onPointerMove,
  ...props
}: SurfaceProps) {
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    onPointerMove?.(event);
    if (!spotlight || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Updating CSS variables avoids React re-renders on every pixel moved.
    event.currentTarget.style.setProperty("--mx", `${x}px`);
    event.currentTarget.style.setProperty("--my", `${y}px`);
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn(
        "relative overflow-hidden rounded-2xl border bg-surface",
        highlighted ? "border-accent-lime/45" : "border-border-subtle",
        spotlight ? "surface-spotlight" : "",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
