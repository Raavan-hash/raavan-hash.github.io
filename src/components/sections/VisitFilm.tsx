"use client";

import { useEffect, useRef, type ReactNode } from "react";

const FILM_SECONDS = 9.65;
const WALK = 0.75; // share of the runway the walk takes

/**
 * Visit's scroll film: the section is a tall runway with a full-screen stage pinned inside it. Scrolling down walks
 * the camera through the pines to the farmhouse, scrolling up walks it back. Writes --v (0 to 1) on the section,
 * which the CSS turns into the words rising in over the house. Under reduced motion nothing scrubs: the stage
 * shows the farmhouse frame with the words already in place.
 */
export function VisitFilm({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = section.current;
    const v = video.current;
    if (!root || !v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("vfs--live");

    let target = 0;
    let shown = 0;
    let raf = 0;

    const read = () => {
      const r = root.getBoundingClientRect();
      const run = root.offsetHeight - window.innerHeight;
      target = Math.min(1, Math.max(0, -r.top / run));
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const frame = () => {
      raf = 0;
      shown += (target - shown) * 0.1;
      if (Math.abs(target - shown) < 0.001) shown = target;
      // one seek at a time: a new one waits until the last frame has landed, so the film never stutters
      // the walk ends at three quarters of the runway; the last quarter holds the house and the words still
      const want = Math.min(Math.min(1, shown / WALK) * FILM_SECONDS, FILM_SECONDS - 0.05);
      const behind = Math.abs(v.currentTime - want) > 0.02;
      if (v.readyState >= 1 && behind && !v.seeking) v.currentTime = want;
      root.style.setProperty("--v", shown.toFixed(4));
      if (shown !== target || behind) raf = requestAnimationFrame(frame);
    };

    // iOS paints a scrubbed video only after it has played once
    const unlock = () => v.play().then(() => v.pause()).catch(() => {});
    window.addEventListener("touchstart", unlock, { once: true, passive: true });
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    read();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      window.removeEventListener("touchstart", unlock);
    };
  }, []);

  return (
    <section ref={section} className="vfs" id="visit" data-place="visit" aria-labelledby="visit-h">
      <div className="vfs__stage">
        <video
          ref={video}
          className="vfs__video"
          src="/video/visit.mp4"
          poster="/images/visit-film-start.jpg"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="vfs__still" src="/images/visit-film-end.jpg" alt="The thatched farmhouse in its forest clearing" />
        <div className="vfs__shade" aria-hidden="true" />
        <p className="vfs__intro" aria-hidden="true">
          Into the pines
        </p>
        {children}
      </div>
    </section>
  );
}
