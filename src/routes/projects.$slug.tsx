import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Figma,
  Loader2,
  Maximize2,
} from "lucide-react";
import { useState } from "react";
import { SparkleField, SparkleIcon } from "@/components/SparkleField";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { useLanguage } from "@/lib/i18n";
import { isolateNumericSuffixes } from "@/lib/text-direction";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) {
      throw notFound();
    }
    return project;
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.title.en} | Ghazaleh Mousavi Portfolio`
      : "Project Unavailable | Ghazaleh Mousavi";
    const description = loaderData
      ? loaderData.shortDesc.en
      : "Project case study in Ghazaleh Mousavi's UI/UX & Graphic Design portfolio.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(!loaderData ? [{ name: "robots", content: "noindex" }] : []),
      ],
    };
  },
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const { lang, isRtl } = useLanguage();
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; caption: string } | null>(null);

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="relative overflow-hidden bg-pastel-grid pb-20">
      <div className="relative border-b border-border/70 bg-sparkle-hero pt-10 pb-14">
        <div className="pointer-events-none absolute inset-0 bg-pastel-grid" aria-hidden="true" />
        <SparkleField density="subtle" />
        <div className="relative z-10 mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            hash="projects"
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/85 px-4 py-1.5 text-xs font-bold text-foreground shadow-xs transition-colors hover:border-primary hover:bg-pastel-lavender"
          >
            {isRtl ? <ArrowRight className="h-3.5 w-3.5" /> : <ArrowLeft className="h-3.5 w-3.5" />}
            <span>{lang === "en" ? "Back to All Projects" : "بازگشت به همه پروژه‌ها"}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold text-primary">
            <span>{project.category[lang]}</span>
            <span>·</span>
            <span>{project.year[lang]}</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {isolateNumericSuffixes(project.title[lang])}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            {isolateNumericSuffixes(project.overview[lang])}
          </p>

          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            <div className="glass-pastel rounded-2xl p-4">
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                {lang === "en" ? "My Role" : "نقش من در پروژه"}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">{project.role[lang]}</p>
            </div>
            <div className="glass-pastel rounded-2xl p-4">
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                {lang === "en" ? "Tools & Methods" : "ابزارها و روش‌ها"}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-pastel-lavender/85 px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {(project.figmaLink || project.externalLink) && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.figmaLink && (
                <a
                  href={project.figmaLink.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  <Figma className="h-4 w-4" />
                  <span>{project.figmaLink.label[lang]}</span>
                </a>
              )}
              {project.externalLink && (
                <a
                  href={project.externalLink.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card/85 px-5 py-2.5 text-sm font-semibold text-primary shadow-xs transition-colors hover:border-primary hover:bg-pastel-lavender"
                >
                  <span>{project.externalLink.label[lang]}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-12 px-4 pt-12 sm:px-6 lg:px-8">
        {project.coverImage && (
          <figure className="mx-auto w-full max-w-xl">
            <Button
              variant="ghost"
              aria-label={lang === "en" ? "View project cover" : "مشاهده کاور پروژه"}
              onClick={() => {
                if (project.coverImage) {
                  setLightboxSrc({ src: project.coverImage, caption: project.title[lang] });
                }
              }}
              className="relative block h-auto w-full overflow-hidden rounded-2xl p-0"
            >
              <img
                src={project.coverImage}
                alt={project.title[lang]}
                className="block h-auto w-full object-contain"
              />
              <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 text-primary shadow-sm">
                <Maximize2 />
              </span>
            </Button>
          </figure>
        )}
        {/* Challenge / Solution / Outcome */}
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: { en: "The Challenge", fa: "مسئله و چالش" },
              body: project.challenge[lang],
              tone: "bg-pastel-blush/70",
            },
            {
              title: { en: "Design Approach", fa: "راهکار طراحی" },
              body: project.solution[lang],
              tone: "bg-pastel-lavender/75",
            },
            {
              title: { en: "Result & Takeaway", fa: "نتیجه و دستاورد" },
              body: project.outcome[lang],
              tone: "bg-pastel-periwinkle/70",
            },
          ].map((box, idx) => (
            <div key={idx} className={`rounded-3xl border border-primary/15 p-6 ${box.tone}`}>
              <h2 className="font-display mb-2 flex items-center gap-2 text-base font-bold text-foreground">
                <SparkleIcon size={13} className="text-sparkle-violet" />
                <span>{box.title[lang]}</span>
              </h2>
              <p className="text-sm leading-relaxed text-foreground/85">{box.body}</p>
            </div>
          ))}
        </div>

        {/* Special In-Progress Loader Showcase for Project #6 */}
        {project.isLoadingProject && project.milestones && (
          <section className="relative overflow-hidden rounded-[2rem] border border-dashed border-primary/40 bg-sparkle-cta p-7 sm:p-10">
            <SparkleField density="subtle" />
            <div className="relative z-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-card text-primary shadow-sm">
                    <Loader2 className="h-5 w-5 animate-spin" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-foreground">
                      {lang === "en"
                        ? "Live Progress: Women's Clothing Boutique Store"
                        : "پیشرفت لحظه‌ای — وب‌سایت فروشگاه لباس زنانه"}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      {lang === "en"
                        ? "Actively designing in Figma · Full screens arriving soon"
                        : "در حال طراحی در Figma · تصاویر کامل به زودی منتشر می‌شود"}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground">
                  {project.loadingProgress ?? 64}% {lang === "en" ? "Loaded" : "تکمیل شده"}
                </span>
              </div>

              <div className="h-3.5 w-full overflow-hidden rounded-full bg-card/90 p-0.5">
                <div
                  className="relative h-full overflow-hidden rounded-full bg-primary"
                  style={{ width: `${project.loadingProgress ?? 64}%` }}
                >
                  <div className="absolute inset-0 w-1/3 bg-card/45 animate-shimmer-bar" />
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {project.milestones.map((m, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl border border-primary/15 bg-card/85 p-4 text-sm backdrop-blur-sm"
                  >
                    {m.status === "done" && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    )}
                    {m.status === "active" && (
                      <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-sparkle-violet" />
                    )}
                    {m.status === "upcoming" && (
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    )}
                    <span className="font-medium text-foreground">{m.label[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Portfolio Visual Gallery */}
        {project.slides.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-extrabold text-foreground">
                {project.versions
                  ? lang === "en" ? "Burgundy Wedding Invitation" : "دعوت‌نامه عروسی بورگاندی"
                  : lang === "en" ? "Visual Gallery & Screens" : "گالری تصاویر و اسکرین‌های پروژه"}
              </h2>
              <span className="text-xs font-medium text-muted-foreground">
                {lang === "en" ? "Click any image to zoom" : "برای بزرگ‌نمایی روی تصویر کلیک کنید"}
              </span>
            </div>

            <div className="space-y-6">
              {project.slides.map((slide, idx) => (
                <figure
                  key={slide.src}
                  className="glass-pastel group overflow-hidden rounded-3xl p-3 sm:p-4"
                >
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setLightboxSrc({ src: slide.src, caption: slide.caption[lang] })}
                    className="relative block h-auto w-full overflow-hidden rounded-2xl bg-secondary p-0 text-start"
                  >
                    <img
                      src={slide.src}
                      alt={slide.caption[lang]}
                      loading={idx === 0 ? "eager" : "lazy"}
                      className="w-full rounded-2xl object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm">
                      <Maximize2 className="h-3.5 w-3.5 text-primary" />
                      <span>{lang === "en" ? "Zoom" : "بزرگ‌نمایی"}</span>
                    </span>
                  </Button>
                  <figcaption className="px-2 pt-3 text-xs font-medium text-muted-foreground sm:text-sm">
                    {idx + 1}. {slide.caption[lang]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {project.versions?.map((version) => (
          <section key={version.title.en} className="space-y-6 border-t border-border pt-10">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                  {version.title[lang]}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {version.description[lang]}
                </p>
              </div>
              <Button asChild className="shrink-0 rounded-full">
                <a href={version.externalLink.url} target="_blank" rel="noreferrer">
                  {version.externalLink.label[lang]}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
            <figure className="mx-auto w-full max-w-xl">
              <Button
                variant="ghost"
                aria-label={lang === "en" ? "View Ivory cover" : "مشاهده کاور آیوری"}
                onClick={() => setLightboxSrc({ src: version.coverImage, caption: version.title[lang] })}
                className="relative block h-auto w-full overflow-hidden rounded-2xl p-0"
              >
                <img src={version.coverImage} alt={version.title[lang]} loading="lazy" className="block h-auto w-full object-contain" />
                <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 text-primary shadow-sm">
                  <Maximize2 />
                </span>
              </Button>
            </figure>
            <div className="space-y-6">
              {version.slides.map((slide) => (
                <figure
                  key={slide.src}
                  className="glass-pastel group overflow-hidden rounded-3xl p-3 sm:p-4"
                >
                  <Button
                    variant="ghost"
                    aria-label={slide.caption[lang]}
                    onClick={() => setLightboxSrc({ src: slide.src, caption: slide.caption[lang] })}
                    className="relative block h-auto w-full overflow-hidden rounded-2xl bg-secondary p-0 text-start"
                  >
                    <img
                      src={slide.src}
                      alt={slide.caption[lang]}
                      loading="lazy"
                      className="block h-auto w-full rounded-2xl object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 text-primary shadow-sm">
                      <Maximize2 />
                    </span>
                  </Button>
                  <figcaption className="px-2 pt-3 text-xs font-medium text-muted-foreground sm:text-sm">
                    {slide.caption[lang]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          {prevProject && (
            <Link
              to="/projects/$slug"
              params={{ slug: prevProject.slug }}
              className="glass-pastel group flex flex-col gap-1 rounded-2xl p-5 transition-colors hover:border-primary/40"
            >
              <span className="text-xs font-bold text-primary">
                {lang === "en" ? "← Previous Project" : "→ پروژه قبلی"}
              </span>
              <span className="font-display text-base font-bold text-foreground group-hover:text-primary">
                {isolateNumericSuffixes(prevProject.title[lang])}
              </span>
            </Link>
          )}
          {nextProject && (
            <Link
              to="/projects/$slug"
              params={{ slug: nextProject.slug }}
              className="glass-pastel group flex flex-col gap-1 rounded-2xl p-5 text-end transition-colors hover:border-primary/40"
            >
              <span className="text-xs font-bold text-primary">
                {lang === "en" ? "Next Project →" : "پروژه بعدی ←"}
              </span>
              <span className="font-display text-base font-bold text-foreground group-hover:text-primary">
                {isolateNumericSuffixes(nextProject.title[lang])}
              </span>
            </Link>
          )}
        </nav>
      </div>

      {/* Lightbox Modal */}
      <Dialog
        open={lightboxSrc !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxSrc(null);
        }}
      >
        {lightboxSrc && (
          <DialogContent className="max-h-[92dvh] w-[calc(100%-2rem)] max-w-5xl overflow-auto rounded-2xl bg-card p-4 pt-10 sm:rounded-2xl">
            <DialogTitle className="sr-only">
              {lang === "en" ? "Project image preview" : "نمایش تصویر پروژه"}
            </DialogTitle>
            <img
              src={lightboxSrc.src}
              alt={lightboxSrc.caption}
              className="mx-auto max-h-[70dvh] w-full rounded-xl object-contain"
            />
            <DialogDescription className="px-2 text-center text-sm font-medium text-foreground">
              {isolateNumericSuffixes(lightboxSrc.caption)}
            </DialogDescription>
          </DialogContent>
        )}
      </Dialog>
    </article>
  );
}
