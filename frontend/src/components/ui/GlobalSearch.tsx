import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { detectIdentifier, isEntityIdentifier } from "@/services/identifiers";
import { useAppStore } from "@/stores/useAppStore";
import { cn } from "@/utils/cn";

interface GlobalSearchProps {
  /** Visual size: compact for inline pages, hero for the landing search bar. */
  size?: "compact" | "hero";
  placeholder?: string;
  initialValue?: string;
  label?: string;
  className?: string;
  /** Optional custom button label for the hero search bar. */
  buttonLabel?: string;
  /** Optional async transition hook (used on the home hero to run the camera dive). */
  onBeforeNavigate?: () => Promise<void>;
}

export function GlobalSearch({
  size = "compact",
  placeholder,
  initialValue = "",
  label = "Search a human gene, Ensembl ID, UniProt accession, PDB ID, or PMID",
  className,
  buttonLabel = "Search",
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
      className={cn(
        "relative flex w-full items-center",
        isHero
          ? "flex-col gap-2 rounded-xl border border-border-default bg-surface/95 p-1.5 backdrop-blur-sm transition-colors focus-within:border-border-strong sm:flex-row"
          : "",
        className,
      )}
    >
      <label className="sr-only" htmlFor={isHero ? "hero-search-input" : "header-search-input"}>
        {label}
      </label>

      <div className="relative flex w-full flex-1 items-center">
        <Search
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute text-fg-muted",
            isHero ? "left-3.5 h-4 w-4" : "left-3 h-4 w-4",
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
            "bio-seq w-full text-fg-primary placeholder:font-sans placeholder:tracking-normal placeholder:text-fg-muted transition",
            isHero
              ? "min-h-[44px] rounded-lg bg-transparent py-2 pl-10 pr-3 text-sm focus:outline-none"
              : "min-h-[44px] rounded-lg border border-border-default bg-surface py-2 pl-9 pr-3 text-sm focus:border-border-strong focus:bg-surface-raised",
          )}
        />
      </div>

      {isHero ? (
        <button
          type="submit"
          className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center rounded-lg bg-surface-raised px-5 py-2 text-sm font-medium text-fg-primary border border-border-default transition hover:border-border-strong hover:bg-surface-hover sm:w-auto"
        >
          {buttonLabel}
        </button>
      ) : null}
    </form>
  );
}
