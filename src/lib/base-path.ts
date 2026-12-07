// The site is served from "/" in Lovable and from "/portfolio/" on GitHub Pages.
// Vite exposes the configured base as import.meta.env.BASE_URL (always ends with "/").
const BASE_URL: string = import.meta.env.BASE_URL || "/";
const PREFIX = BASE_URL.replace(/\/+$/, "");

/** True for the static GitHub Pages build, which lives under a sub-path. */
export const IS_SUBPATH_DEPLOY = PREFIX !== "";

/** Router basepath: "/" at the root, "/portfolio" under GitHub Pages. */
export const ROUTER_BASEPATH = PREFIX === "" ? "/" : PREFIX;

/** Prefix a root-relative public path ("/cv/file.pdf", "/#contact") with the deploy base. */
export function withBase(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${PREFIX}${path}`;
}
