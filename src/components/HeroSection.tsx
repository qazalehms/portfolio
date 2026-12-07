import { ArrowDownRight, Download } from "lucide-react";
import { MARQUEE_ITEMS, PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";
import { isolateNumericSuffixes } from "@/lib/text-direction";
import { SparkleField, SparkleIcon } from "./SparkleField";
import { TypingRole } from "./TypingRole";

export function HeroSection() {
  const { lang } = useLanguage();
  const activeCv = PROFILE.cv[lang];

  return (
    <section id="home" className="relative overflow-hidden bg-sparkle-hero">
      <div className="pointer-events-none absolute inset-0 bg-pastel-grid" aria-hidden="true" />
      <SparkleField />

      <div className="relative mx-auto max-w-4xl px-4 pt-16 pb-20 sm:px-6 md:pt-24 md:pb-28 lg:px-8">
        <div className="relative z-10 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/85 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-xs backdrop-blur-sm">
            <SparkleIcon size={13} className="animate-twinkle text-sparkle-violet" />
            <span>{PROFILE.location[lang]}</span>
          </div>

          <div className="space-y-2">
            {lang === "en" && <p className="text-2xl font-medium text-muted-foreground sm:text-3xl">Hi, I'm</p>}
            <h1 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.04] font-extrabold tracking-tight text-foreground">
              {lang === "fa" ? "سلام من غزاله هستم" : PROFILE.firstName.en}
              <span className="ms-2 inline-block align-top text-sparkle-violet">
                <SparkleIcon size={28} className="animate-twinkle" />
              </span>
            </h1>
          </div>

          {/* Signature Figma selection-frame role badge inspired by reference */}
          <div className="inline-flex pt-1">
            <div className="figma-box inline-flex items-center gap-1.5 px-4 py-2 shadow-sm">
              <span className="absolute -top-1.5 -left-1.5 h-2.5 w-2.5 border border-figma-blue bg-card" />
              <span className="absolute -top-1.5 -right-1.5 h-2.5 w-2.5 border border-figma-blue bg-card" />
              <span className="absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 border border-figma-blue bg-card" />
              <span className="absolute -bottom-1.5 -right-1.5 h-2.5 w-2.5 border border-figma-blue bg-card" />
              <TypingRole />
              <span className="inline-block h-5 w-0.5 bg-figma-blue animate-cursor-blink" />
            </div>
          </div>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {isolateNumericSuffixes(PROFILE.tagline[lang])}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 max-sm:w-full"
            >
              <span>{lang === "en" ? "View My Works" : "مشاهده پروژه‌ها"}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={activeCv.href}
              download={activeCv.filename}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/25 bg-card/90 px-5 py-3 text-sm font-semibold text-foreground shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-pastel-lavender max-sm:w-full"
            >
              <Download className="h-4 w-4 text-primary" />
              <span>{activeCv.label}</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card/70 px-5 py-3 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground max-sm:w-full"
            >
              {lang === "en" ? "Get in Touch" : "ارتباط با من"}
            </a>
          </div>
        </div>
      </div>

      {/* Continuous pastel marquee strip inspired by reference */}
      <div className="relative border-y border-primary/15 bg-pastel-lavender/75 py-3.5 backdrop-blur-sm">
        <div className="flex overflow-hidden" dir="ltr">
          <div className="flex shrink-0 items-center gap-8 pe-8 animate-marquee">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={idx}
                className="flex shrink-0 items-center gap-3 text-sm font-semibold text-secondary-foreground"
              >
                <SparkleIcon size={13} className="text-sparkle-violet" />
                <span>{isolateNumericSuffixes(item[lang])}</span>
              </div>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-8 pe-8 animate-marquee" aria-hidden="true">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`dup-${idx}`}
                className="flex shrink-0 items-center gap-3 text-sm font-semibold text-secondary-foreground"
              >
                <SparkleIcon size={13} className="text-sparkle-violet" />
                <span>{isolateNumericSuffixes(item[lang])}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
