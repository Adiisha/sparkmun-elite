import { Toaster } from "@/components/ui/sonner";
import {
  Link,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  useRouterState,
} from "@tanstack/react-router";
import Header from "./components/Header";
import { ThemeProvider } from "./context/ThemeContext";
import About from "./pages/About";
import Events from "./pages/Events";
import Home from "./pages/Home";
import JoinUs from "./pages/JoinUs";

const rootRoute = createRootRoute({
  component: () => (
    <ThemeProvider>
      <div>
        <Header />
        <Outlet />
        <Toaster />
      </div>
    </ThemeProvider>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const eventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/events",
  component: Events,
});

const joinRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/join",
  component: JoinUs,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  eventsRoute,
  joinRoute,
  aboutRoute,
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

export { useRouterState, Link };
