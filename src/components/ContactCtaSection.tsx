import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { OPEN_FOR, PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/lib/i18n";
import { SparkleField, SparkleIcon } from "./SparkleField";

export function ContactCtaSection() {
  const { lang } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error(
        lang === "en"
          ? "Please fill in your name, email, and message."
          : "لطفاً نام، ایمیل و متن پیام خود را وارد کنید.",
      );
      return;
    }

    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n${name.trim()} (${email.trim()})`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    toast.success(
      lang === "en"
        ? "Opening your email app. Looking forward to connecting!"
        : "در حال باز کردن برنامه ایمیل شما — خوشحال می‌شم در ارتباط باشیم!",
    );
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <SparkleField density="subtle" />
      <div className="relative z-10 mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
        {/* Prominent Resume Download CTA Banner */}
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-sparkle-cta p-8 shadow-xl shadow-primary/10 sm:p-12">
          <SparkleField density="subtle" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-card/85 px-3.5 py-1 text-xs font-bold text-primary shadow-xs">
                <SparkleIcon size={12} className="text-sparkle-violet animate-twinkle" />
                <span>
                  {lang === "en"
                    ? "Open for Remote & Onsite Roles"
                    : "آماده همکاری ریموت و حضوری"}
                </span>
              </div>
              <h2
                className={`font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl ${
                  lang === "fa" ? "leading-[1.55]" : "leading-tight"
                }`}
              >
                {lang === "en"
                  ? "Looking for a thoughtful Junior UI/UX Designer?"
                  : "به دنبال یک طراح جونیور UI/UX با پیشینه قوی گرافیک هستید؟"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                <Send className="h-4 w-4" />
                <span>{lang === "en" ? "Get in Touch" : "در ارتباط باشیم"}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Standalone contact heading, followed by the form and direct details */}
        <div className="glass-pastel relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
          <SparkleIcon
            size={72}
            className="absolute -end-3 -top-4 text-sparkle-violet/10 animate-twinkle"
          />
          <div className="relative z-10 max-w-3xl space-y-2.5">
            <h3 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
              {lang === "en" ? "Let's Work Together" : "بیایید همکاری کنیم"}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {lang === "en"
                ? "Have an opportunity, project, or just want to say hello? Fill out the form or reach out directly."
                : "فرصت شغلی، پروژه یا پیامی دارید؟ می‌توانید از طریق فرم یا راه‌های ارتباطی زیر مستقیم پیام بدهید."}
            </p>
          </div>
        </div>

        <div id="contact-form" className="grid scroll-mt-24 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-pastel space-y-3 rounded-3xl p-6 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 font-medium text-foreground transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span dir="ltr">{PROFILE.email}</span>
              </a>
              <a
                href="tel:+989195789658"
                className="flex items-center gap-3 font-medium text-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span dir="ltr">{PROFILE.phone}</span>
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{PROFILE.location[lang]}</span>
              </div>

              <div className="flex flex-wrap gap-2 pt-3">
                {[
                  { label: "LinkedIn", url: PROFILE.linkedin },
                  { label: "Behance", url: PROFILE.behance },
                  { label: "GitHub", url: PROFILE.github },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-primary/20 bg-pastel-lavender/65 px-3.5 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {social.label} ↗
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
                {lang === "en" ? "Open For" : "آماده همکاری در"}
              </p>
              <div className="flex flex-wrap gap-2">
                {OPEN_FOR.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground"
                  >
                    <SparkleIcon size={10} className="text-sparkle-violet" />
                    <span>{item[lang]}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-pastel space-y-5 rounded-[2rem] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2.5 text-sm font-semibold text-foreground">
                <span>{lang === "en" ? "Name" : "نام"}</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === "en" ? "Your name" : "نام شما"}
                  className="w-full rounded-2xl border border-input bg-background/80 px-4 py-3 text-sm font-normal text-foreground outline-none transition-colors focus:border-primary"
                />
              </label>
              <label className="flex flex-col gap-2.5 text-sm font-semibold text-foreground">
                <span>{lang === "en" ? "Email" : "ایمیل"}</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === "en" ? "you@example.com" : "you@example.com"}
                  className="w-full rounded-2xl border border-input bg-background/80 px-4 py-3 text-sm font-normal text-foreground outline-none transition-colors focus:border-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2.5 text-sm font-semibold text-foreground">
              <span>{lang === "en" ? "Subject" : "موضوع"}</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={
                  lang === "en" ? "Junior UI/UX opportunity or collaboration" : "همکاری UI/UX یا پروژه طراحی"
                }
                className="w-full rounded-2xl border border-input bg-background/80 px-4 py-3 text-sm font-normal text-foreground outline-none transition-colors focus:border-primary"
              />
            </label>

            <label className="flex flex-col gap-2.5 text-sm font-semibold text-foreground">
              <span>{lang === "en" ? "Message" : "پیام"}</span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === "en" ? "Tell me about your team or project..." : "پیام خود را اینجا بنویسید..."
                }
                className="w-full resize-none rounded-2xl border border-input bg-background/80 px-4 py-3 text-sm font-normal text-foreground outline-none transition-colors focus:border-primary"
              />
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:bg-primary/90 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>{lang === "en" ? "Send Message" : "ارسال پیام"}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}