import { Link } from "react-router-dom";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page Not Found");

  return (
    <div className="flex flex-col items-center py-20 text-center">
      <p className="bio-seq text-sm font-medium text-accent-violet-text">404</p>
      <h1 className="mt-2 text-3xl font-bold text-fg-primary focus:outline-none">Page not found</h1>
      <p className="mt-3 max-w-md text-sm text-fg-secondary">
        The route you requested does not exist in BIOVERSE. Head back to search a gene or explore
        the available modules.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-accent-cyan px-4 py-2 text-sm font-semibold text-fg-inverse transition hover:brightness-110"
      >
        Return home
      </Link>
    </div>
  );
}
