import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Loader2, Sparkles } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { useLanguage } from "@/lib/i18n";
import { isolateNumericSuffixes } from "@/lib/text-direction";
import { SparkleDrift, SparkleIcon } from "./SparkleField";

export function ProjectsSection() {
  const { lang } = useLanguage();

  return (
    <section id="projects" className="relative overflow-hidden py-20 sm:py-28">
      <SparkleDrift />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
              <SparkleIcon size={14} className="animate-twinkle text-sparkle-violet" />
              <span>{lang === "en" ? "Selected Works" : "آثار و پروژه‌های منتخب"}</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              {lang === "en" ? "Projects" : "پروژه‌ها"}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {lang === "en"
              ? "Click any project to explore the full story, process, and visual gallery right here."
              : "روی هر پروژه کلیک کنید تا توضیحات کامل، روند طراحی و گالری تصاویر آن در همین سایت باز شود."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => {
            if (project.isLoadingProject) {
              return (
                <Link
                  key={project.slug}
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-dashed border-primary/40 bg-sparkle-cta p-5 shadow-md shadow-primary/10 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:shadow-xl"
                >
                  <div className="relative mb-5 flex aspect-[16/10] flex-col items-center justify-center overflow-hidden rounded-2xl border border-primary/20 bg-card/85 p-5 text-center backdrop-blur-sm">
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 text-sparkle-violet animate-twinkle"
                    >
                      <SparkleIcon size={16} />
                    </span>
                    <span
                      aria-hidden="true"
                      style={{ animationDelay: "1.1s" }}
                      className="absolute bottom-3 left-4 text-sparkle-gold animate-twinkle"
                    >
                      <SparkleIcon size={14} />
                    </span>

                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-pastel-lavender text-primary shadow-sm">
                      <Loader2 className="h-6 w-6 animate-spin" />
                    </div>

                    <p className="font-display text-sm font-bold text-foreground">
                      {lang === "en" ? "Loading New Case Study..." : "در حال بارگذاری پروژه جدید..."}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {lang === "en" ? "Women's Clothing Boutique Store" : "وب‌سایت فروشگاه لباس زنانه"}
                    </p>

                    <div className="mt-4 h-2.5 w-full max-w-[210px] overflow-hidden rounded-full bg-pastel-lavender">
                      <div
                        className="relative h-full overflow-hidden rounded-full bg-primary"
                        style={{ width: `${project.loadingProgress ?? 64}%` }}
                      >
                        <div className="absolute inset-0 w-1/2 bg-card/45 animate-shimmer-bar" />
                      </div>
                    </div>
                    <span className="mt-1.5 text-[11px] font-bold text-primary">
                      {project.loadingProgress ?? 64}% · {lang === "en" ? "In Progress" : "در حال طراحی"}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-primary">
                        <span className="inline-flex items-center gap-1">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>{project.category[lang]}</span>
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-foreground transition-colors group-hover:text-primary">
                        {project.title[lang]}
                      </h3>
                      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {project.shortDesc[lang]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-primary/15 pt-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 2).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="rounded-full bg-card/90 px-2.5 py-0.5 text-[11px] font-semibold text-foreground"
                          >
                            {tag[lang]}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                        <span>{lang === "en" ? "Sneak Peek" : "پیش‌نمایش"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            }

            return (
              <Link
                key={project.slug}
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className="glass-pastel group flex flex-col overflow-hidden rounded-[1.75rem] p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-2xl bg-secondary">
                  {project.coverImage && (
                    <img
                      src={project.coverImage}
                      alt={project.title[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute top-3 right-3 rounded-full bg-pastel-lavender/95 px-2.5 py-1 text-[11px] font-semibold text-secondary-foreground backdrop-blur-sm">
                    {project.year[lang]}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-4 px-1 pb-1">
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-primary">{project.category[lang]}</p>
                    <h3 className="font-display text-xl font-extrabold text-foreground transition-colors group-hover:text-primary">
                      {isolateNumericSuffixes(project.title[lang])}
                    </h3>
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {isolateNumericSuffixes(project.shortDesc[lang])}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border/70 pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 2).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="rounded-full bg-pastel-lavender/75 px-2.5 py-0.5 text-[11px] font-semibold text-secondary-foreground"
                        >
                          {tag[lang]}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                      <span>{lang === "en" ? "View Details" : "مشاهده جزئیات"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}