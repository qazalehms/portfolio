// Runs after `GITHUB_PAGES=true vite build`. Finishes the static output for GitHub Pages:
//   1. checks that the prerendered index.html exists,
//   2. writes 404.html, the SPA fallback GitHub Pages serves for any URL without its own file
//      (deep links, refreshes). It is the app shell rendered without page content, so the
//      router boots in the browser and shows the page for whatever URL was requested.
//      (A byte copy of index.html would hydrate the home page's HTML on the wrong URL.)
//   3. writes .nojekyll so GitHub Pages serves every file as-is.
import { existsSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const BASE = "/portfolio/";
const outDir = resolve(import.meta.dirname, "../dist/client");
const indexHtml = resolve(outDir, "index.html");

if (!existsSync(indexHtml)) {
  console.error(`[github-pages] Missing ${indexHtml}. Did the build prerender "/"?`);
  process.exit(1);
}

// The server bundle only honours the shell header while prerendering.
process.env["TSS_PRERENDERING"] = "true";
const serverModule = (await import(
  pathToFileURL(resolve(import.meta.dirname, "../dist/server/server.js")).href
)) as { default: { fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> } };

const response = await serverModule.default.fetch(
  new Request(`http://localhost${BASE}`, { headers: { "X-TSS_SHELL": "true" } }),
  {},
  {},
);
const shell = await response.text();
if (!response.ok || !shell.includes("<html")) {
  console.error(`[github-pages] Could not render the SPA shell (status ${response.status}).`);
  process.exit(1);
}

await writeFile(resolve(outDir, "404.html"), shell);
await writeFile(resolve(outDir, ".nojekyll"), "");
console.log(`[github-pages] Static site ready in dist/client (index.html + 404.html, base ${BASE}).`);
process.exit(0);
