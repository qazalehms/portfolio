// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages build: `bun run build:github-pages` (run by .github/workflows/deploy.yml), which
// sets GITHUB_PAGES=true and then writes 404.html via scripts/github-pages-postbuild.ts.
// It emits plain static files for https://qazalehms.github.io/portfolio/ with no server target.
// Without the flag the project builds as usual for the Lovable preview, served from "/".
const githubPages = process.env["GITHUB_PAGES"] === "true";
const GITHUB_PAGES_BASE = "/portfolio";

// Every page is prerendered to its own index.html. Keep in sync with the slugs in
// src/data/projects.ts (src/test/github-pages.test.ts fails when they drift).
const GITHUB_PAGES_ROUTES = [
  "/",
  "/projects/houseplants",
  "/projects/snappfood",
  "/projects/ode-and-vow",
  "/projects/graphic-design",
  "/projects/visual-experiments",
  "/projects/new-project-loading",
];

export default defineConfig(
  githubPages
    ? {
        // No Cloudflare/Nitro server output: static files only.
        nitro: false,
        vite: { base: `${GITHUB_PAGES_BASE}/` },
        tanstackStart: {
          server: { entry: "server" },
          router: { basepath: GITHUB_PAGES_BASE },
          pages: GITHUB_PAGES_ROUTES.map((path) => ({ path })),
          prerender: { enabled: true, autoStaticPathsDiscovery: false, crawlLinks: false },
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
      },
);
