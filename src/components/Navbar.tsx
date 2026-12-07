import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/i18n";
import { withBase } from "@/lib/base-path";
import { Button } from "@/components/ui/button";
import { SparkleIcon } from "./SparkleField";

const NAV_LINKS = [
  { href: "/#home", en: "Home", fa: "خانه" },
  { href: "/#about", en: "About", fa: "درباره من" },
  { href: "/#experience", en: "Experience", fa: "سوابق و مهارت‌ها" },
  { href: "/#projects", en: "Projects", fa: "پروژه‌ها" },
];

export function Navbar() {
  const { lang, setLang } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2 text-foreground">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pastel-lavender text-primary ring-1 ring-primary/20 transition-transform group-hover:scale-105">
            <SparkleIcon size={17} className="animate-twinkle" />
          </span>
          <span className="font-display text-base font-bold tracking-tight">
            {lang === "en" ? "Ghazaleh" : "غزاله موسوی"}
          </span>
        </Link>

        <nav aria-label={lang === "en" ? "Primary" : "منوی اصلی"} className="order-last flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-2 md:order-none md:w-auto md:gap-5 lg:gap-7">
          {NAV_LINKS.map((item) => (
            <Button asChild variant="link"
              key={item.href}
              className="h-auto p-0 text-xs font-medium text-muted-foreground hover:text-primary hover:no-underline sm:text-sm"
            >
              <a href={withBase(item.href)}>{item[lang]}</a>
            </Button>
          ))}
          <Button asChild variant="link" className="h-auto p-0 text-xs text-primary hover:no-underline md:hidden">
            <a href={withBase("/#contact")}>{lang === "en" ? "Get in Touch" : "ارتباط با من"}</a>
          </Button>
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label={lang === "en" ? "Language switcher" : "تغییر زبان"}
            className="flex items-center rounded-full border border-border bg-card p-0.5 text-xs font-semibold shadow-xs"
          >
            <Button
              variant="ghost"
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`h-auto rounded-full px-2.5 py-1 text-xs transition-colors ${
                lang === "en"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              EN
            </Button>
            <Button
              variant="ghost"
              type="button"
              onClick={() => setLang("fa")}
              aria-pressed={lang === "fa"}
              className={`h-auto rounded-full px-2.5 py-1 text-xs transition-colors ${
                lang === "fa"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              فارسی
            </Button>
          </div>

          <Button asChild variant="outline"
            className="hidden h-auto rounded-full border-primary/25 bg-card px-4 py-1.5 text-sm font-medium text-foreground shadow-xs hover:border-primary hover:bg-pastel-lavender md:inline-flex"
          >
            <a href={withBase("/#contact")}>{lang === "en" ? "Get in Touch" : "ارتباط با من"}</a>
          </Button>
        </div>
      </div>

    </header>
  );
}