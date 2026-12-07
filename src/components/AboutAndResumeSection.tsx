import { Award, Briefcase, Download, ExternalLink, GraduationCap, Languages } from "lucide-react";
import {
  ABOUT,
  CERTIFICATES,
  EDUCATION,
  EXPERIENCES,
  LANGUAGES,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";
import { isolateNumericSuffixes } from "@/lib/text-direction";
import { SparkleDrift, SparkleIcon } from "./SparkleField";

const TONE_CLASS: Record<"lavender" | "blush" | "periwinkle" | "mint", string> = {
  lavender: "bg-pastel-lavender/75 border-primary/15",
  blush: "bg-pastel-blush/75 border-accent-foreground/10",
  periwinkle: "bg-pastel-periwinkle/75 border-primary/15",
  mint: "bg-pastel-mint/75 border-primary/10",
};

export function AboutAndResumeSection() {
  const { lang } = useLanguage();
  const activeCv = PROFILE.cv[lang];

  return (
    <>
      {/* About Section */}
      <section id="about" className="relative overflow-hidden py-20 sm:py-24">
        <SparkleDrift />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
                <SparkleIcon size={14} className="text-sparkle-violet" />
                <span>{lang === "en" ? "About Me" : "درباره من"}</span>
              </div>
              <h2 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                {ABOUT.greeting[lang]}
              </h2>
              <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
                {isolateNumericSuffixes(ABOUT.intro[lang])}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {ABOUT.availabilityNote[lang]}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={activeCv.href}
                  download={activeCv.filename}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
                >
                  <Download className="h-4 w-4" />
                  <span>{activeCv.label}</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-pastel-lavender"
                >
                  {lang === "en" ? "Get in Touch" : "گفتگو درباره همکاری"}
                </a>
              </div>
            </div>

            <div className="grid gap-4 lg:col-span-5">
              {ABOUT.pillars.map((pillar, i) => (
                <div key={i} className="glass-pastel rounded-3xl p-6">
                  <div className="mb-2 flex items-center gap-2 text-primary">
                    <SparkleIcon size={16} className="text-sparkle-violet" />
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {isolateNumericSuffixes(pillar.title[lang])}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pillar.body[lang]}
                  </p>
                </div>
              ))}

              <div className="rounded-3xl border border-primary/20 bg-pastel-lavender/65 p-5">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
                  <Languages className="h-4 w-4 text-primary" />
                  <span>{lang === "en" ? "Languages & IELTS" : "زبان‌ها و مدرک آیلتس"}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {LANGUAGES.map((item, idx) => (
                    <span
                      key={idx}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                        item.highlight
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "border border-primary/20 bg-card text-foreground"
                      }`}
                    >
                      {item.highlight && <SparkleIcon size={11} />}
                      <span>
                        {item.name[lang]} · {item.level[lang]}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience, Skills & Education Band */}
      <section
        id="experience"
        className="relative overflow-hidden border-y border-border/70 bg-secondary/40 py-20 sm:py-24"
      >
        <SparkleDrift />
        <div className="relative z-10 mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Work Experience (Chronological) */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
                <Briefcase className="h-3.5 w-3.5" />
                <span>{lang === "en" ? "Career Timeline" : "مسیر حرفه‌ای"}</span>
              </div>
              <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                {lang === "en" ? "Work Experience" : "سوابق کاری"}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {lang === "en"
                  ? "Over 5 years across visual communication, packaging, brand design, and digital content, ordered chronologically."
                  : "بیش از ۵ سال تجربه در طراحی بصری، بسته‌بندی، برندینگ و تولید محتوای دیجیتال به ترتیب زمانی."}
              </p>
            </div>

            <ol className="relative space-y-5 lg:col-span-8">
              {EXPERIENCES.map((exp, idx) => (
                <li
                  key={idx}
                  className="glass-pastel relative rounded-3xl p-6 transition-all hover:border-primary/35"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        {exp.role[lang]}
                      </h3>
                      <p className="text-sm font-medium text-primary">{exp.company[lang]}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-pastel-lavender px-3 py-1 text-xs font-semibold text-secondary-foreground">
                        {exp.period[lang]}
                      </span>
                      <span className="rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground">
                        {exp.type[lang]}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {exp.summary[lang]}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Skills & Tools */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
                  <SparkleIcon size={14} className="text-sparkle-violet" />
                  <span>{lang === "en" ? "Toolkit & Capabilities" : "ابزارها و مهارت‌ها"}</span>
                </div>
                <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                  {lang === "en" ? "Skills & Tools" : "مهارت‌ها و ابزارها"}
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-4 py-1.5 text-xs font-bold text-primary shadow-xs">
                <SparkleIcon size={12} className="text-sparkle-gold" />
                <span>
                  {lang === "en" ? "English Proficiency: IELTS 7.0" : "تسلط به زبان انگلیسی: آیلتس ۷.۰"}
                </span>
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group, idx) => (
                <div
                  key={idx}
                  className={`rounded-3xl border p-5 ${TONE_CLASS[group.tone]}`}
                >
                  <h3 className="font-display mb-3.5 text-base font-bold text-foreground">
                    {group.title[lang]}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill, sIdx) => (
                      <li
                        key={sIdx}
                        className="rounded-full border border-border/80 bg-card/90 px-3 py-1 text-xs font-medium text-foreground shadow-2xs"
                      >
                        {skill[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
                <GraduationCap className="h-4 w-4" />
                <span>{lang === "en" ? "Education" : "تحصیلات دانشگاهی"}</span>
              </div>
              <h2 className="font-display text-3xl font-extrabold text-foreground">
                {lang === "en" ? "Academic Background" : "تحصیلات"}
              </h2>
              <div className="glass-pastel rounded-3xl p-6">
                <span className="inline-block rounded-full bg-pastel-blush px-3 py-1 text-xs font-bold text-accent-foreground">
                  {EDUCATION.period[lang]}
                </span>
                <h3 className="font-display mt-3 text-xl font-bold text-foreground">
                  {EDUCATION.degree[lang]}
                </h3>
                <p className="mt-1 text-sm font-semibold text-primary">{EDUCATION.school[lang]}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {EDUCATION.note[lang]}
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
                <Award className="h-4 w-4" />
                <span>{lang === "en" ? "Certifications & Courses" : "گواهینامه‌ها و دوره‌ها"}</span>
              </div>
              <h2 className="font-display text-3xl font-extrabold text-foreground">
                {lang === "en" ? "Continuous Learning" : "گواهینامه‌های معتبر"}
              </h2>

              <div className="space-y-3">
                {CERTIFICATES.map((cert, idx) => (
                  <div
                    key={idx}
                    className="glass-pastel flex flex-col items-start gap-3 rounded-2xl p-4"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-foreground sm:text-base">
                        {cert.title[lang]}
                      </h3>
                      <p className="text-xs text-muted-foreground sm:text-sm">
                        {cert.issuer[lang]} · {cert.period[lang]}
                      </p>
                    </div>
                    {cert.links && cert.links.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {cert.links.map((link, lIdx) => (
                          <a
                            key={lIdx}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-pastel-lavender/65 px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                          >
                            <span>{link.label[lang]}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}