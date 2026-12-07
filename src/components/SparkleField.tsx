interface SparkleIconProps {
  className?: string;
  size?: number;
}

export function SparkleIcon({ className = "", size = 18 }: SparkleIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1.5C12.8 7.3 16.7 11.2 22.5 12C16.7 12.8 12.8 16.7 12 22.5C11.2 16.7 7.3 12.8 1.5 12C7.3 11.2 11.2 7.3 12 1.5Z" />
    </svg>
  );
}

const HERO_STARS = [
  { top: "10%", left: "6%", size: 18, delay: "0s", tone: "text-sparkle-violet/80" },
  { top: "18%", left: "44%", size: 13, delay: "0.7s", tone: "text-sparkle-gold/90" },
  { top: "28%", left: "14%", size: 10, delay: "1.4s", tone: "text-primary/50" },
  { top: "14%", left: "86%", size: 20, delay: "0.4s", tone: "text-sparkle-violet/70" },
  { top: "36%", left: "92%", size: 12, delay: "1.9s", tone: "text-sparkle-gold/85" },
  { top: "68%", left: "8%", size: 16, delay: "1.1s", tone: "text-sparkle-violet/75" },
  { top: "78%", left: "48%", size: 11, delay: "2.1s", tone: "text-primary/45" },
  { top: "82%", left: "84%", size: 15, delay: "0.9s", tone: "text-sparkle-gold/80" },
  { top: "48%", left: "52%", size: 9, delay: "1.6s", tone: "text-sparkle-violet/60" },
  { top: "62%", left: "94%", size: 10, delay: "2.5s", tone: "text-primary/50" },
  { top: "8%", left: "64%", size: 9, delay: "1.8s", tone: "text-sparkle-gold/65" },
  { top: "34%", left: "30%", size: 8, delay: "2.8s", tone: "text-sparkle-violet/55" },
  { top: "56%", left: "20%", size: 11, delay: "0.6s", tone: "text-sparkle-gold/60" },
  { top: "72%", left: "74%", size: 9, delay: "2.2s", tone: "text-sparkle-violet/55" },
  { top: "88%", left: "56%", size: 8, delay: "1.2s", tone: "text-primary/40" },
  { top: "42%", left: "76%", size: 7, delay: "3s", tone: "text-sparkle-gold/55" },
];

const GLITTER_DOTS = [
  { top: "16%", left: "24%", delay: "0.3s" },
  { top: "24%", left: "68%", delay: "1.2s" },
  { top: "44%", left: "8%", delay: "2.0s" },
  { top: "56%", left: "38%", delay: "0.8s" },
  { top: "74%", left: "26%", delay: "1.7s" },
  { top: "70%", left: "66%", delay: "2.3s" },
  { top: "30%", left: "78%", delay: "0.5s" },
  { top: "88%", left: "16%", delay: "1.5s" },
  { top: "8%", left: "38%", delay: "2.4s" },
  { top: "50%", left: "64%", delay: "1.1s" },
  { top: "84%", left: "92%", delay: "2.7s" },
];

export function SparkleField({ density = "normal" }: { density?: "normal" | "subtle" }) {
  const stars = density === "subtle" ? HERO_STARS.slice(0, 8) : HERO_STARS;
  const dots = density === "subtle" ? GLITTER_DOTS.slice(0, 5) : GLITTER_DOTS;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {stars.map((s, idx) => (
        <span
          key={idx}
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          className={`absolute animate-twinkle ${s.tone}`}
        >
          <SparkleIcon size={s.size} />
        </span>
      ))}
      {dots.map((d, idx) => (
        <span
          key={`dot-${idx}`}
          style={{ top: d.top, left: d.left, animationDelay: d.delay }}
          className="absolute h-1.5 w-1.5 rounded-full bg-sparkle-violet/45 shadow-[0_0_8px_var(--sparkle-violet)] animate-twinkle"
        />
      ))}
    </div>
  );
}

const DRIFT_STARS = [
  { top: "6%", left: "8%", size: 14, delay: "0.2s", tone: "text-sparkle-violet/45" },
  { top: "12%", left: "72%", size: 11, delay: "1.3s", tone: "text-sparkle-gold/50" },
  { top: "22%", left: "34%", size: 9, delay: "0.8s", tone: "text-primary/35" },
  { top: "30%", left: "90%", size: 13, delay: "1.9s", tone: "text-sparkle-violet/40" },
  { top: "38%", left: "16%", size: 10, delay: "2.4s", tone: "text-sparkle-gold/45" },
  { top: "46%", left: "58%", size: 12, delay: "0.5s", tone: "text-sparkle-violet/35" },
  { top: "54%", left: "80%", size: 9, delay: "1.6s", tone: "text-primary/30" },
  { top: "62%", left: "26%", size: 11, delay: "2.1s", tone: "text-sparkle-gold/40" },
  { top: "70%", left: "64%", size: 8, delay: "0.9s", tone: "text-sparkle-violet/30" },
  { top: "78%", left: "44%", size: 10, delay: "1.1s", tone: "text-primary/25" },
  { top: "86%", left: "88%", size: 7, delay: "2.7s", tone: "text-sparkle-gold/30" },
  { top: "92%", left: "12%", size: 8, delay: "1.4s", tone: "text-sparkle-violet/25" },
  { top: "16%", left: "52%", size: 8, delay: "2.3s", tone: "text-sparkle-violet/35" },
  { top: "26%", left: "82%", size: 9, delay: "0.3s", tone: "text-sparkle-gold/40" },
  { top: "36%", left: "46%", size: 7, delay: "1.7s", tone: "text-primary/30" },
  { top: "50%", left: "6%", size: 9, delay: "2.6s", tone: "text-sparkle-violet/30" },
  { top: "64%", left: "50%", size: 8, delay: "1s", tone: "text-sparkle-gold/35" },
  { top: "74%", left: "10%", size: 7, delay: "2.9s", tone: "text-sparkle-violet/30" },
  { top: "84%", left: "72%", size: 9, delay: "0.7s", tone: "text-sparkle-gold/35" },
  { top: "96%", left: "36%", size: 7, delay: "1.9s", tone: "text-primary/25" },
];

const DRIFT_DOTS = [
  { top: "10%", left: "48%", delay: "0.4s" },
  { top: "26%", left: "6%", delay: "1.5s" },
  { top: "40%", left: "74%", delay: "2.2s" },
  { top: "58%", left: "40%", delay: "0.7s" },
  { top: "68%", left: "92%", delay: "1.8s" },
  { top: "82%", left: "60%", delay: "2.6s" },
  { top: "18%", left: "20%", delay: "2s" },
  { top: "44%", left: "88%", delay: "0.9s" },
  { top: "72%", left: "34%", delay: "2.4s" },
  { top: "90%", left: "70%", delay: "1.3s" },
];

/**
 * Faint star + glitter drift that fades out toward the bottom of its section,
 * so the lower half of the page keeps the sparkly identity without feeling busy.
 */
export function SparkleDrift() {
  const fade = "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 55%, rgba(0,0,0,0.35) 80%, transparent 97%)";

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
      style={{ maskImage: fade, WebkitMaskImage: fade }}
    >
      {DRIFT_STARS.map((s, idx) => (
        <span
          key={idx}
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          className={`absolute animate-twinkle ${s.tone}`}
        >
          <SparkleIcon size={s.size} />
        </span>
      ))}
      {DRIFT_DOTS.map((d, idx) => (
        <span
          key={`dot-${idx}`}
          style={{ top: d.top, left: d.left, animationDelay: d.delay }}
          className="absolute h-1.5 w-1.5 rounded-full bg-sparkle-violet/30 shadow-[0_0_6px_var(--sparkle-violet)] animate-twinkle"
        />
      ))}
    </div>
  );
}