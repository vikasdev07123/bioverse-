import { useEffect, useState, type FormEvent } from "react";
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
  placeholder,
  initialValue = "",
  label = "Search a human gene, Ensembl ID, UniProt accession, PDB ID, or PMID",
  className,
  onBeforeNavigate,
}: GlobalSearchProps) {
  const [query, setQuery] = useState(initialValue);
  const [isSmallScreen, setIsSmallScreen] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 480,
  );
  const navigate = useNavigate();
  const addRecentQuery = useAppStore((state) => state.addRecentQuery);

  useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth < 480);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const resolvedPlaceholder =
    placeholder ??
    (isSmallScreen ? "Search a gene or ID" : "Search gene, Ensembl ID, UniProt or PDB...");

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
        aria-label={label}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={resolvedPlaceholder}
        autoComplete="off"
        spellCheck={false}
        className={cn(
          "bio-seq w-full rounded-lg border border-border-default bg-surface text-fg-primary placeholder:font-sans placeholder:tracking-normal placeholder:text-fg-muted transition focus:border-border-strong focus:bg-surface-raised",
          isHero
            ? "min-h-[52px] py-3.5 pl-12 pr-28 text-base shadow-lg shadow-black/40"
            : "min-h-[40px] py-1.5 pl-9 pr-3 text-sm",
        )}
      />
      {isHero ? (
        <button
          type="submit"
          className="absolute right-1.5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-accent-cyan px-4 text-sm font-semibold text-fg-inverse transition hover:brightness-110"
        >
          Explore
        </button>
      ) : null}
    </form>
  );
}
