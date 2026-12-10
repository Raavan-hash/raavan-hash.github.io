"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The scroll for "Watch the practice": a tall runway with the stage pinned inside it. Writes --f (0 to 1) on the
 * section: the lead film starts full screen and settles into its frame as the page moves, then the other films
 * rise in as cards. Phones and reduced motion get no runway: the films simply stack.
 */
export function FilmsScroll({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const wide = window.matchMedia("(min-width: 900px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let target = 0;
    let shown = 0;

    const live = () => wide.matches && !still.matches;
    const frame = () => {
      raf = 0;
      shown += (target - shown) * 0.12;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      root.style.setProperty("--f", shown.toFixed(4));
      if (shown !== target) raf = requestAnimationFrame(frame);
    };
    const read = () => {
      root.classList.toggle("fls--live", live());
      if (!live()) {
        root.style.removeProperty("--f");
        return;
      }
      const r = root.getBoundingClientRect();
      const run = root.offsetHeight - window.innerHeight;
      target = Math.min(1, Math.max(0, -r.top / Math.max(1, run)));
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    wide.addEventListener("change", read);
    read();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      wide.removeEventListener("change", read);
    };
  }, []);

  return (
    <section ref={section} className="sm sm-dark sm-films fls" id="films" aria-labelledby="films-h">
      <div className="fls__stage">{children}</div>
    </section>
  );
}
