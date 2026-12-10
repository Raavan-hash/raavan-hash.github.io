"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Chapter } from "@/types/domain";

/** Where each chapter's scene starts and ends in stay.mp4, in seconds. */
const SCENES = [
  { from: 0, to: 5.8 },
  { from: 5.8, to: 11.65 },
  { from: 11.65, to: 17.55 },
  { from: 17.55, to: 23.6 },
];
/** Within a chapter's share of the scroll: the scene plays over the first part, then darkens and holds its words. */
const PLAY = 0.62;

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The stay as one full-screen scroll film in four chapters. The stage is pinned; each chapter gets its own stretch
 * of scroll. Its scene plays as the page moves, its number and title rise in over it, then the picture darkens and
 * the chapter's words settle and hold, before the next scene comes up out of the dark. Scrolling up plays it back.
 * Writes --dark (the shade) and --t (the chapter's own progress) and marks the chapter in view.
 */
export function StayFilm({ chapters }: { chapters: Chapter[] }) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const n = chapters.length;

  useEffect(() => {
    const root = section.current;
    const v = video.current;
    if (!root || !v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("stf--live");
    const items = [...root.querySelectorAll<HTMLElement>("[data-chapter]")];

    let target = 0;
    let shown = 0;
    let raf = 0;
    let current = -1;

    const read = () => {
      const r = root.getBoundingClientRect();
      const run = root.offsetHeight - window.innerHeight;
      target = clamp(-r.top / run);
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const frame = () => {
      raf = 0;
      shown += (target - shown) * 0.1;
      if (Math.abs(target - shown) < 0.0005) shown = target;

      const pos = Math.min(n - 0.0001, shown * n);
      const i = Math.floor(pos);
      const t = pos - i;
      const s = SCENES[i % SCENES.length];
      const want = s.from + clamp(t / PLAY) * (s.to - s.from - 0.06);
      const behind = Math.abs(v.currentTime - want) > 0.02;
      if (v.readyState >= 1 && behind && !v.seeking) v.currentTime = want;

      // the dark: the scene comes up out of it, and falls back into it once the scene has played
      const rise = i === 0 ? 0 : 1 - clamp(t / 0.12);
      const fall = clamp((t - PLAY) / (1 - PLAY - 0.08));
      root.style.setProperty("--dark", Math.max(rise, fall).toFixed(3));
      root.style.setProperty("--t", t.toFixed(4));
      if (i !== current) {
        current = i;
        items.forEach((el, k) => el.toggleAttribute("data-now", k === i));
      }
      if (shown !== target || behind) raf = requestAnimationFrame(frame);
    };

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
  }, [n]);

  return (
    <section ref={section} className="stf" id="stay" aria-labelledby="stay-h" style={{ "--n": n } as CSSProperties}>
      <div className="stf__stage">
        <video
          ref={video}
          className="stf__video"
          src="/video/stay.mp4"
          poster="/images/stay-film-0.3.jpg"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="stf__shade" aria-hidden="true" />
        <h2 id="stay-h" className="stf__head">
          A retreat in <em>divine peace</em>
        </h2>
        <ol className="stf__chapters">
          {chapters.map((c, i) => (
            <li key={c.title} className="stf__chapter" data-chapter="" data-now={i === 0 ? "" : undefined}>
              <p className="stf__no">
                {String(i + 1).padStart(2, "0")} <span>/ {String(n).padStart(2, "0")}</span>
              </p>
              <h3 className="stf__title">{c.title}</h3>
              <p className="stf__body">{c.text}</p>
              {i === n - 1 && (
                <a className="stf__btn" href="#retreats">
                  See the retreat dates
                </a>
              )}
            </li>
          ))}
        </ol>
        <ol className="stf__dots" aria-hidden="true">
          {chapters.map((c, i) => (
            <li key={c.title} style={{ "--k": i } as CSSProperties} />
          ))}
        </ol>
      </div>
    </section>
  );
}
