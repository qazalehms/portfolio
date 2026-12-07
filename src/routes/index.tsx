import { createFileRoute } from "@tanstack/react-router";
import { AboutAndResumeSection } from "@/components/AboutAndResumeSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ghazaleh Mousavi | Junior UI/UX & Graphic Designer Portfolio" },
      {
        name: "description",
        content:
          "Explore UI/UX case studies (Houseplants, Snappfood, Ode & Vow), +5 years of Graphic Design, Visual Experiments, skills, IELTS 7.0, and bilingual resumes of Ghazaleh Mousavi.",
      },
      { property: "og:title", content: "Ghazaleh Mousavi | Junior UI/UX Designer Portfolio" },
      {
        property: "og:description",
        content:
          "Junior UI/UX Designer with +5 years in Graphic Design. Open to Remote & Onsite roles.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HeroSection />
      <AboutAndResumeSection />
      <ProjectsSection />
      <ContactCtaSection />
    </>
  );
}
