import { describe, expect, it } from "vitest";
import { CERTIFICATES, EDUCATION, EXPERIENCES, LANGUAGES, PROFILE } from "@/data/portfolio";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

describe("Ghazaleh portfolio requirements", () => {
  it("includes all 6 requested project sections in order with the 6th as loading state", () => {
    expect(PROJECTS.map((p) => p.slug)).toEqual([
      "houseplants",
      "snappfood",
      "ode-and-vow",
      "graphic-design",
      "visual-experiments",
      "new-project-loading",
    ]);
    const loadingProject = getProjectBySlug("new-project-loading");
    expect(loadingProject?.isLoadingProject).toBe(true);
    expect(loadingProject?.milestones?.length).toBeGreaterThan(0);
  });

  it("links the Houseplants project to the supplied Figma design", () => {
    expect(getProjectBySlug("houseplants")?.figmaLink?.url).toBe(
      "https://www.figma.com/design/xyW4YPIZ3ZJM69cmaY58c7/Houseplants?node-id=0-1&t=IugstdiHgtijXgC8-1",
    );
  });

  it("uses the new Houseplants cover and exactly two replacement gallery images", () => {
    const houseplants = getProjectBySlug("houseplants");
    expect(houseplants?.coverImage).toBe("/portfolio/houseplants/cover.jpg");
    expect(houseplants?.slides.map((slide) => slide.src)).toEqual([
      "/portfolio/houseplants/slide-1.jpg",
      "/portfolio/houseplants/slide-2.jpg",
    ]);
  });

  it("provides separate downloadable English and Persian resume files", () => {
    expect(PROFILE.cv.en.href).toBe("/cv/Ghazaleh-Mousavi-CV-EN.pdf");
    expect(PROFILE.cv.fa.href).toBe("/cv/Ghazaleh-Mousavi-CV-FA.pdf");
  });

  it("uses the supplied Snappfood cover and exactly two replacement designs", () => {
    const snappfood = getProjectBySlug("snappfood");
    expect(snappfood?.coverImage).toBe("/portfolio/snappfood/cover-plus40.jpg");
    expect(snappfood?.slides.map((slide) => slide.src)).toEqual([
      "/portfolio/snappfood/design-1.jpg",
      "/portfolio/snappfood/design-2.jpg",
    ]);
  });

  it("links Snappfood to the supplied Figma design and labels its audience as +40", () => {
    const snappfood = getProjectBySlug("snappfood");
    expect(snappfood?.figmaLink?.url).toBe(
      "https://www.figma.com/design/bfTY7NRdeYrD20cCzbkPWT/Snappfood?node-id=0-1&t=810K4hVPy74NFHdN-1",
    );
    expect(snappfood?.title.fa).toContain("+40");
  });

  it("uses the supplied Burgundy cover and four Ode & Vow gallery designs", () => {
    const odeAndVow = getProjectBySlug("ode-and-vow");
    expect(odeAndVow?.coverImage).toBe("/portfolio/ode-and-vow/cover.jpg");
    expect(odeAndVow?.slides.map((slide) => slide.src)).toEqual([
      "/portfolio/ode-and-vow/slide-1.jpg",
      "/portfolio/ode-and-vow/slide-2.jpg",
      "/portfolio/ode-and-vow/slide-3.jpg",
      "/portfolio/ode-and-vow/slide-4.jpg",
    ]);
    expect(odeAndVow?.title.en).toContain("Burgundy & Ivory Wedding Invitations");
  });

  it("keeps Ivory inside Ode & Vow with its supplied live link and three designs", () => {
    const versions = getProjectBySlug("ode-and-vow")?.versions;
    expect(versions).toHaveLength(1);
    expect(versions?.[0]?.externalLink.url).toBe("https://odeandvow.my.canva.site/ivory-wedding-website");
    expect(versions?.[0]?.coverImage).toBe("/portfolio/ode-and-vow/ivory/cover.jpg");
    expect(versions?.[0]?.slides.map((slide) => slide.src)).toEqual([
      "/portfolio/ode-and-vow/ivory/slide-1.jpg",
      "/portfolio/ode-and-vow/ivory/slide-2.jpg",
      "/portfolio/ode-and-vow/ivory/slide-3.jpg",
    ]);
    expect(PROJECTS).toHaveLength(6);
  });

  it("uses the selected graphic design cover and nine works in numeric upload order", () => {
    const graphicDesign = getProjectBySlug("graphic-design");
    expect(graphicDesign?.coverImage).toBe("/portfolio/graphic-design/cover-selected.jpg");
    expect(graphicDesign?.slides.map((slide) => slide.src)).toEqual(
      Array.from({ length: 9 }, (_, index) => `/portfolio/graphic-design/work-${index + 1}.jpg`),
    );
  });

  it("identifies the Snappfood accessibility case study as a redesign on project cards", () => {
    const snappfood = getProjectBySlug("snappfood");
    expect(snappfood?.category.en).toBe("Accessibility UX Redesign Case Study");
    expect(snappfood?.category.fa).toContain("بازطراحی");
  });

  it("describes Graphic Design item 8 as a cabinet company brochure", () => {
    const item = getProjectBySlug("graphic-design")?.slides[7];
    expect(item?.caption.en).toBe("Company brochure for a cabinet manufacturing business");
    expect(item?.caption.fa).toBe("بروشور معرفی شرکت کابینت‌سازی");
  });

  it("uses the supplied Visual Experiments cover and eight works in upload order", () => {
    const visual = getProjectBySlug("visual-experiments");
    expect(visual?.coverImage).toBe("/portfolio/visual-experiments/cover.jpg");
    expect(visual?.slides.map((slide) => slide.src)).toEqual(
      Array.from({ length: 8 }, (_, index) => `/portfolio/visual-experiments/slide-${index + 1}.jpg`),
    );
    expect(visual?.slides[7]?.caption.en).toContain("Sora Handmade thank you cards");
  });

  it("keeps underscores out of visitor-facing project copy", () => {
    expect(JSON.stringify(PROJECTS)).not.toContain("_");
  });

  it("includes IELTS 7.0, Sociology degree, 4 chronological experiences, and 5 CV certifications", () => {
    expect(LANGUAGES.some((l) => l.level.en.includes("IELTS 7.0"))).toBe(true);
    expect(EDUCATION.degree.en).toBe("Bachelor of Sociology");
    expect(EXPERIENCES).toHaveLength(4);
    expect(EXPERIENCES[0]?.period.en).toContain("2023");
    expect(EXPERIENCES[3]?.period.en).toContain("2020");
    expect(CERTIFICATES).toHaveLength(5);
  });
});
