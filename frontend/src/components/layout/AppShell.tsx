import { useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { LogoMark } from "@/components/layout/LogoMark";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import { cn } from "@/utils/cn";

const NAV_ITEMS = [
  { to: "/explore", label: "Explore" },
  { to: "/alignment", label: "Alignment Studio" },
  { to: "/about", label: "About" },
] as const;

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="flex min-h-screen flex-col text-fg-primary">
      {/* First focusable element on every page for keyboard users. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent-cyan focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-fg-inverse"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-border-subtle bg-base/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 text-fg-primary transition hover:text-accent-cyan"
          >
            <LogoMark className="h-7 w-7 text-accent-cyan" />
            <span className="font-display text-lg font-semibold tracking-wider">BIOVERSE</span>
          </Link>

          <div className="hidden flex-1 justify-center md:flex">
            <GlobalSearch className="max-w-md" />
          </div>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-accent-cyan-soft text-accent-cyan"
                      : "text-fg-secondary hover:bg-surface-raised hover:text-fg-primary",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Small-screen accessible disclosure toggle */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex cursor-pointer items-center justify-center rounded-md border border-border-default p-2 text-fg-secondary transition hover:bg-surface-raised hover:text-fg-primary md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen ? (
          <div
            id="mobile-nav-panel"
            className="border-t border-border-subtle bg-surface px-4 py-4 md:hidden"
          >
            <GlobalSearch className="mb-3" />
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition",
                      isActive
                        ? "bg-accent-cyan-soft text-accent-cyan"
                        : "text-fg-secondary hover:bg-surface-raised hover:text-fg-primary",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <main
        id="main-content"
        className={cn(
          "w-full flex-1",
          isHome ? "" : "mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8",
        )}
      >
        {children}
      </main>

      <footer className="border-t border-border-subtle bg-surface/60">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>Data from public scientific databases. Every record shows its source.</p>
          <p className="bio-seq text-fg-muted">BIOVERSE v0.1 · Research &amp; education only</p>
        </div>
      </footer>
    </div>
  );
}
