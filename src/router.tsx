import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { IS_SUBPATH_DEPLOY, ROUTER_BASEPATH } from "./lib/base-path";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    // "/" in Lovable, "/portfolio" on GitHub Pages (follows the Vite base).
    basepath: ROUTER_BASEPATH,
    // GitHub Pages serves each page as <route>/index.html and redirects to the trailing slash,
    // so the static build treats the slash form as canonical.
    trailingSlash: IS_SUBPATH_DEPLOY ? "always" : "never",
    context: { queryClient },
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
