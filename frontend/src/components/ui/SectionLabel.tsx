import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

/** Small monospace uppercase eyebrow label preceded by a short hairline rule. */
export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "bio-seq inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-accent-lime",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-6 bg-accent-lime/70" />
      <span>{children}</span>
    </p>
  );
}
