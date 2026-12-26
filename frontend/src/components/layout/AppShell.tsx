import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { LogoMark } from "@/components/layout/LogoMark";
import { cn } from "@/utils/cn";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/explore", label: "Explore", end: false },
  { to: "/alignment", label: "Alignment Studio", end: false },
  { to: "/about", label: "About", end: false },
] as const;

const FOOTER_SOURCES = [
  "Ensembl",
  "UniProt",
  "RCSB PDB",
  "AlphaFold DB",
  "STRING",
  "PubMed / NCBI",
] as const;

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const sentinelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const pageContentRef = useRef<HTMLDivElement>(null);

  // Detect ~24px scroll using IntersectionObserver (avoids scroll listeners).
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry?.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Accessible full-screen mobile dialog: focus trap, Esc, inert bg, scroll lock.
  useEffect(() => {
    const bg = pageContentRef.current;
    if (!menuOpen) {
      bg?.removeAttribute("inert");
      document.body.style.overflow = "";
      return;
    }

    bg?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      bg?.removeAttribute("inert");
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function closeMenuAndReturnFocus() {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }

  const headerSolid = !isHome || scrolled;

  return (
    <div className="flex min-h-screen flex-col text-fg-primary">
      {/* Zero-height scroll sentinel placed 24px from top */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-6 w-px"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent-lime focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-lime"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-40 transition-colors duration-200",
          headerSolid
            ? "border-b border-border-subtle bg-base/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 text-fg-primary transition hover:opacity-90"
          >
            <LogoMark className="h-7 w-7" />
            <span className="font-display text-sm font-semibold tracking-[0.2em]">BIOVERSE</span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 min-[900px]:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "relative py-1 text-sm font-medium transition-colors",
                    isActive
                      ? "text-fg-primary after:absolute after:right-0 after:-bottom-0.5 after:left-0 after:h-[2px] after:bg-accent-lime"
                      : "text-fg-muted hover:text-fg-primary",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden min-[900px]:block">
            <Link
              to="/explore"
              className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-accent-lime px-4 py-1.5 text-sm font-semibold text-on-lime transition hover:bg-accent-lime-hover"
            >
              Explore BIOVERSE
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-dialog"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-border-default bg-surface/80 text-fg-primary transition hover:border-border-strong min-[900px]:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Accessible mobile navigation dialog */}
      {menuOpen ? (
        <div
          ref={dialogRef}
          id="mobile-menu-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col bg-base px-6 py-5 min-[900px]:hidden"
        >
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 text-fg-primary"
            >
              <LogoMark className="h-7 w-7" />
              <span className="font-display text-sm font-semibold tracking-[0.2em]">
                BIOVERSE
              </span>
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenuAndReturnFocus}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-border-default text-fg-primary transition hover:border-border-strong"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-12 flex flex-col gap-5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "font-display text-2xl font-semibold tracking-tight transition",
                    isActive ? "text-accent-lime" : "text-fg-primary hover:text-accent-lime",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-10">
            <Link
              to="/explore"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-accent-lime px-6 text-sm font-semibold text-on-lime transition hover:bg-accent-lime-hover"
            >
              Explore BIOVERSE
            </Link>
          </div>
        </div>
      ) : null}

      <div ref={pageContentRef} className="flex min-h-screen flex-col">
        <main
          id="main-content"
          className={cn(
            "w-full flex-1",
            isHome ? "" : "mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8",
          )}
        >
          {children}
        </main>

        <footer className="border-t border-border-subtle bg-surface/50">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div className="lg:col-span-2">
                <Link to="/" className="inline-flex items-center gap-2.5 text-fg-primary">
                  <LogoMark className="h-6 w-6" />
                  <span className="font-display text-sm font-semibold tracking-[0.2em]">
                    BIOVERSE
                  </span>
                </Link>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-muted">
                  A transparent bioinformatics exploration platform for human genes, proteins,
                  structures, variants, networks, and scientific literature.
                </p>
                <p className="mt-3 text-xs text-fg-muted">
                  For research and education only. No clinical interpretation.
                </p>
              </div>

              <div>
                <h2 className="bio-seq text-[11px] font-medium uppercase tracking-[0.14em] text-fg-secondary">
                  Platform
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-fg-muted">
                  <li>
                    <Link to="/explore" className="transition hover:text-fg-primary">
                      Explore Identifiers
                    </Link>
                  </li>
                  <li>
                    <Link to="/gene/TP53" className="transition hover:text-fg-primary">
                      Sample Entity (TP53)
                    </Link>
                  </li>
                  <li>
                    <Link to="/alignment" className="transition hover:text-fg-primary">
                      Alignment Studio
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="transition hover:text-fg-primary">
                      Methods &amp; Sources
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="bio-seq text-[11px] font-medium uppercase tracking-[0.14em] text-fg-secondary">
                  Planned Sources
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-fg-muted">
                  {FOOTER_SOURCES.map((source) => (
                    <li key={source}>{source}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border-subtle pt-6 text-xs text-fg-muted sm:flex-row sm:items-center">
              <p>Data from public scientific databases. Every record shows its source.</p>
              <p className="bio-seq">BIOVERSE v0.3 · Frontend-only edition</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
