import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

// Each route is lazy-loaded so the initial bundle stays lightweight.
const HomePage = lazy(() => import("@/routes/HomePage"));
const ExplorePage = lazy(() => import("@/routes/ExplorePage"));
const GenePage = lazy(() => import("@/routes/GenePage"));
const AlignmentRoute = lazy(() => import("@/routes/AlignmentRoute"));
const AboutPage = lazy(() => import("@/routes/AboutPage"));
const NotFoundPage = lazy(() => import("@/routes/NotFoundPage"));
const DesignSystemPage = import.meta.env.DEV
  ? lazy(() => import("@/routes/DesignSystemPage"))
  : null;

function RouteFallback() {
  return (
    <div className="py-16 text-center text-sm text-fg-muted" role="status" aria-live="polite">
      Loading view…
    </div>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/gene/:id/*" element={<GenePage />} />
        <Route path="/alignment" element={<AlignmentRoute />} />
        <Route path="/about" element={<AboutPage />} />
        {DesignSystemPage ? <Route path="/design" element={<DesignSystemPage />} /> : null}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
