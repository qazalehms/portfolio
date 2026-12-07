import { useEffect, useState } from "react";
import { HERO_ROLES } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";

export function TypingRole() {
  const { lang } = useLanguage();
  const [text, setText] = useState(HERO_ROLES[0]?.[lang] ?? "");

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout>;
    let index = 0;
    let length = 0;
    let deleting = false;
    function tick() {
      const role = HERO_ROLES[index]?.[lang] ?? "";
      length += deleting ? -1 : 1;
      setText(role.slice(0, length));
      let delay = deleting ? 45 : 85;
      if (!deleting && length === role.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && length === 0) {
        deleting = false;
        index = (index + 1) % HERO_ROLES.length;
        delay = 300;
      }
      timer = setTimeout(tick, delay);
    }
    function start() {
      clearTimeout(timer);
      index = 0;
      length = 0;
      deleting = false;
      setText(HERO_ROLES[0]?.[lang] ?? "");
      if (!motion.matches) timer = setTimeout(tick, 600);
    }
    start();
    motion.addEventListener("change", start);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener("change", start);
    };
  }, [lang]);

  return (
    <span className="inline-grid min-w-0 text-base font-bold text-foreground sm:text-xl">
      {HERO_ROLES.map((role) => (
        <span key={role.en} aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-nowrap">
          {role[lang]}
        </span>
      ))}
      <span aria-hidden="true" className="col-start-1 row-start-1 whitespace-nowrap">{text}</span>
      <span className="sr-only">{HERO_ROLES.map((role) => role[lang]).join(" / ")}</span>
    </span>
  );
}