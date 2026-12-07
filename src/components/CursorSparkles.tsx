import { useEffect, useRef } from "react";

const TONES = ["text-sparkle-violet", "text-sparkle-gold", "text-chart-2", "text-chart-5", "text-figma-blue"];

export function CursorSparkles() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = container.current;
    if (!host) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastTime = 0;
    let lastTouchTime = 0;
    let color = 0;
    const active = new Set<Animation>();

    function sparkle(x: number, y: number, spread = 0) {
      if (!host) return;
      const star = document.createElement("span");
      star.className = `cursor-sparkle ${TONES[color % TONES.length] ?? "text-primary"}`;
      color += 1;
      const angle = color * 2.4;
      const offsetX = Math.cos(angle) * spread;
      const offsetY = Math.sin(angle) * spread;
      star.style.left = `${x + offsetX}px`;
      star.style.top = `${y + 9 + offsetY}px`;
      host.append(star);
      const animation = star.animate([
        { opacity: 0.9, transform: "translate(-50%, 0) scale(1) rotate(0deg)" },
        { opacity: 0, transform: `translate(calc(-50% + ${offsetX + (color % 3 - 1) * 12}px), ${28 + offsetY}px) scale(0.15) rotate(85deg)` },
      ], { duration: spread ? 800 : 650, easing: "ease-out" });
      active.add(animation);
      animation.onfinish = () => { active.delete(animation); star.remove(); };
    }

    function move(event: PointerEvent) {
      if (motion.matches || event.pointerType !== "mouse" || performance.now() - lastTime < 28) return;
      lastTime = performance.now();
      sparkle(event.clientX, event.clientY);
    }

    function tap(event: PointerEvent) {
      if (motion.matches || event.pointerType === "mouse") return;
      for (let index = 0; index < 5; index += 1) {
        sparkle(event.clientX, event.clientY, 6 + index * 3);
      }
    }
    function touchTrail(event: TouchEvent) {
      if (motion.matches || performance.now() - lastTouchTime < 45) return;
      const touch = event.touches[0];
      if (!touch) return;
      lastTouchTime = performance.now();
      sparkle(touch.clientX, touch.clientY);
    }
    function clear() {
      for (const animation of active) animation.cancel();
      active.clear();
      host?.replaceChildren();
    }
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", tap, { passive: true });
    window.addEventListener("touchmove", touchTrail, { passive: true });
    motion.addEventListener("change", clear);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", tap);
      window.removeEventListener("touchmove", touchTrail);
      motion.removeEventListener("change", clear);
      clear();
    };
  }, []);

  return <div ref={container} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden" />;
}