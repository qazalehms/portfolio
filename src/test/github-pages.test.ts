import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PROJECTS } from "@/data/projects";

async function loadBasePath(baseUrl: string) {
  vi.resetModules();
  vi.stubEnv("BASE_URL", baseUrl);
  return import("@/lib/base-path");
}

describe("GitHub Pages base path", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("serves files and routes under /portfolio when built for qazalehms.github.io/portfolio", async () => {
    const { withBase, ROUTER_BASEPATH } = await loadBasePath("/portfolio/");

    expect(ROUTER_BASEPATH).toBe("/portfolio");
    expect(withBase("/cv/Ghazaleh-Mousavi-CV-EN.pdf")).toBe(
      "/portfolio/cv/Ghazaleh-Mousavi-CV-EN.pdf",
    );
    expect(withBase("/portfolio/houseplants/cover.jpg")).toBe(
      "/portfolio/portfolio/houseplants/cover.jpg",
    );
    expect(withBase("/favicon.ico")).toBe("/portfolio/favicon.ico");
    expect(withBase("/#contact")).toBe("/portfolio/#contact");
  });

  it("leaves paths untouched when served from the site root", async () => {
    const { withBase, ROUTER_BASEPATH } = await loadBasePath("/");

    expect(ROUTER_BASEPATH).toBe("/");
    expect(withBase("/cv/Ghazaleh-Mousavi-CV-EN.pdf")).toBe("/cv/Ghazaleh-Mousavi-CV-EN.pdf");
    expect(withBase("https://example.com/a.jpg")).toBe("https://example.com/a.jpg");
  });

  it("prerenders a static page for every project", () => {
    const viteConfig = readFileSync(resolve(__dirname, "../../vite.config.ts"), "utf8");

    for (const project of PROJECTS) {
      expect(viteConfig).toContain(`"/projects/${project.slug}"`);
    }
  });
});
