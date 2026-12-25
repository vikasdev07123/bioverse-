import {
  AlertCircle,
  Bot,
  ExternalLink,
  FlaskConical,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { buildSourceUrl } from "@/services/provenance";
import type { EvidenceKind, SourceName } from "@/types";
import { cn } from "@/utils/cn";

interface EvidenceMeta {
  label: string;
  description: string;
  Icon: LucideIcon;
  className: string;
}

const EVIDENCE_META: Record<EvidenceKind, EvidenceMeta> = {
  experimental: {
    label: "Experimental",
    description: "Measured directly in a laboratory experiment and deposited in a public database.",
    Icon: FlaskConical,
    className: "border-success/35 bg-success-soft text-success",
  },
  predicted: {
    label: "Predicted",
    description: "Computed by a scientific model such as AlphaFold rather than measured directly.",
    Icon: Sparkles,
    className: "border-accent-cyan/35 bg-accent-cyan-soft text-accent-cyan",
  },
  curated: {
    label: "Curated",
    description: "Reviewed and annotated by human domain experts using published evidence.",
    Icon: ShieldCheck,
    className: "border-info/35 bg-info-soft text-info",
  },
  unreviewed: {
    label: "Unreviewed",
    description: "Imported automatically without manual curator review.",
    Icon: AlertCircle,
    className: "border-warning/35 bg-warning-soft text-warning",
  },
  "ai-generated": {
    label: "AI-generated",
    description:
      "Drafted by an AI model for explanation only; always verify against the linked source.",
    Icon: Bot,
    className: "border-accent-violet/45 bg-accent-violet-soft text-accent-violet-text",
  },
};

export interface EvidenceBadgeProps {
  kind: EvidenceKind;
  source?: SourceName;
  id?: string;
  className?: string;
}

export function EvidenceBadge({ kind, source, id, className }: EvidenceBadgeProps) {
  const { label, description, Icon, className: toneClass } = EVIDENCE_META[kind];

  let href: string | null = null;
  if (source && id) {
    try {
      href = buildSourceUrl(source, id);
    } catch {
      href = null;
    }
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        toneClass,
        className,
      )}
      title={description}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      {source && id && href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="bio-seq ml-1 inline-flex items-center gap-1 border-l border-current/25 pl-1.5 underline decoration-current/40 underline-offset-2 transition hover:decoration-current"
        >
          <span>
            {source}:{id}
          </span>
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
    </span>
  );
}
