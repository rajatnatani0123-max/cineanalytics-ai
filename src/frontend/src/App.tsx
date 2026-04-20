import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import { PageLoader } from "./components/LoadingSpinner";
import { MovieComparison } from "./pages/MovieComparison";
import { MovieDashboard } from "./pages/MovieDashboard";
import { MovieDetail } from "./pages/MovieDetail";

const ClashMode = lazy(() =>
  import("./pages/ClashMode").then((m) => ({ default: m.ClashMode })),
);

const ChartsShowcase = lazy(() =>
  import("./pages/ChartsShowcase").then((m) => ({ default: m.ChartsShowcase })),
);

// ─── Root Route ───────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

// ─── Child Routes ─────────────────────────────────────────────────────────────
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: MovieDashboard,
});

const movieDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/movies/$id",
  component: MovieDetail,
});

const compareRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/compare",
  component: MovieComparison,
});

const clashRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/clash",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ClashMode />
    </Suspense>
  ),
});

const chartsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/charts",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ChartsShowcase />
    </Suspense>
  ),
});

// ─── Router ───────────────────────────────────────────────────────────────────
const routeTree = rootRoute.addChildren([
  indexRoute,
  movieDetailRoute,
  compareRoute,
  clashRoute,
  chartsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
