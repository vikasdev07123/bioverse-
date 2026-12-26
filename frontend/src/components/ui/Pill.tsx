import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export type PillTone = "neutral" | "lime" | "violet" | "cyan" | "success" | "warning";

interface PillProps {
  children: ReactNode;
  tone?: PillTone;
  className?: string;
}

const TONE_CLASSES: Record<PillTone, string> = {
  neutral: "border-border-default bg-surface-raised text-fg-muted",
  lime: "border-accent-lime/35 bg-accent-lime-soft text-accent-lime",
  violet: "border-accent-violet/35 bg-accent-violet-soft text-accent-violet-text",
  cyan: "border-accent-cyan/35 bg-accent-cyan-soft text-accent-cyan",
  success: "border-success/30 bg-success-soft text-success",
  warning: "border-warning/30 bg-warning-soft text-warning",
};

export function Pill({ children, tone = "neutral", className }: PillProps) {
  return (
    <span
      className={cn(
        "bio-seq inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
