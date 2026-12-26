import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { detectIdentifier, isEntityIdentifier } from "@/services/identifiers";
import { useAppStore } from "@/stores/useAppStore";
import { cn } from "@/utils/cn";

interface GlobalSearchProps {
  /** Visual size: compact for the header, prominent for the home hero. */
  size?: "compact" | "hero";
  placeholder?: string;
  initialValue?: string;
  label?: string;
  className?: string;
  /** Optional async transition hook (used on the home hero to run the camera dive). */
  onBeforeNavigate?: () => Promise<void>;
}

export function GlobalSearch({
  size = "compact",
  placeholder = "Search gene, Ensembl, UniProt, PDB, or PMID…",
  initialValue = "",
  label = "Search biological records",
  className,
  onBeforeNavigate,
}: GlobalSearchProps) {
  const [query, setQuery] = useState(initialValue);
  const navigate = useNavigate();
  const addRecentQuery = useAppStore((state) => state.addRecentQuery);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    addRecentQuery(trimmed);
    const detected = detectIdentifier(trimmed);

    if (onBeforeNavigate) {
      await onBeforeNavigate();
    }

    if (isEntityIdentifier(detected.kind)) {
      navigate(`/gene/${encodeURIComponent(detected.value)}`);
    } else {
      navigate(`/explore?q=${encodeURIComponent(trimmed)}`);
    }
  }

  const isHero = size === "hero";

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn("relative flex w-full items-center", className)}
    >
      <label className="sr-only" htmlFor={isHero ? "hero-search-input" : "header-search-input"}>
        {label}
      </label>
      <Search
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute text-fg-muted",
          isHero ? "left-4 h-5 w-5" : "left-3 h-4 w-4",
        )}
      />
      <input
        id={isHero ? "hero-search-input" : "header-search-input"}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        className={cn(
          "bio-seq w-full rounded-lg border border-border-default bg-surface text-fg-primary placeholder:font-sans placeholder:tracking-normal placeholder:text-fg-muted transition focus:border-border-strong focus:bg-surface-raised",
          isHero
            ? "py-3.5 pl-12 pr-28 text-base shadow-lg shadow-black/40"
            : "py-1.5 pl-9 pr-3 text-sm",
        )}
      />
      {isHero ? (
        <button
          type="submit"
          className="absolute right-2 cursor-pointer rounded-md bg-accent-cyan px-4 py-2 text-sm font-semibold text-fg-inverse transition hover:brightness-110"
        >
          Explore
        </button>
      ) : null}
    </form>
  );
}
