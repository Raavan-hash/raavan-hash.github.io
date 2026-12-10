"use client";

import { useEffect, useRef } from "react";

const FILM_SECONDS = 53.5;

/** Lines over the film, timed in seconds of hero-final-v5. Each line rises out of its own mask. */
const BEATS: { from: number; to: number; lines: string[]; place: "left" | "right" | "centre" }[] = [
  { from: 8.2, to: 15.8, lines: ["From the Himalayas", "to a Dutch forest."], place: "left" },
  { from: 17, to: 24, lines: ["Thatched roof,", "a hall with a fireplace."], place: "right" },
  { from: 33, to: 39.6, lines: ["Phones stay", "in the basket."], place: "left" },
  { from: 40.5, to: 46.6, lines: ["Yoga, pranayama,", "Vipassana. Every day."], place: "right" },
  { from: 48.2, to: FILM_SECONDS + 1, lines: ["This is the part", "we don't rush."], place: "centre" },
];
const TITLE_OUT = { from: 3.2, to: 6.2 }; // seconds of film over which the opening title leaves
const DISSOLVE = { from: 3.8, to: 7.4 }; // the Buddha bursts into particles: the name scatters with him
const FADE = 1.1; // seconds of film for a line to rise in or out
const STAGGER = 0.35; // the second line follows the first by this share of FADE

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

type Props = {
  greeting: string;
  wordmark: string;
  title: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
};

/** The golden Buddha keyed out of the film: bright, warm pixels stay, dark space goes. */
const KEY = { lumaFrom: 90, lumaTo: 150, warmFrom: 25, warmTo: 70 };
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

/**
 * The client's scroll film: scrolling down plays the film forward, scrolling up plays it back.
 * Native scroll only (a passive read, written once a frame); the stage sticks inside its own section.
 * The opening: the Buddha comes up first, then the name rises behind him. The name sits under a canvas that
 * holds only the Buddha, keyed out of the current frame, so he always stays in front of it as the film moves.
 */
export function HeroFilm({ greeting, wordmark, title, primaryHref, primaryLabel, secondaryHref, secondaryLabel }: Props) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const cut = useRef<HTMLCanvasElement>(null);

  // the Buddha in front of the name: redrawn whenever the film shows a new frame during the opening
  useEffect(() => {
    const v = video.current;
    const c = cut.current;
    if (!v || !c) return;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const poster = new Image();
    poster.src = "/images/hero-poster.jpg";

    const draw = () => {
      const fromVideo = v.readyState >= 2;
      // past the opening the layer is wiped and hidden, so no old frame can stay over the film
      if (fromVideo && v.currentTime >= TITLE_OUT.to) {
        ctx.clearRect(0, 0, c.width, c.height);
        c.style.visibility = "hidden";
        return;
      }
      c.style.visibility = "visible";
      const src: CanvasImageSource = fromVideo ? v : poster;
      const sw0 = fromVideo ? v.videoWidth : poster.naturalWidth;
      const sh0 = fromVideo ? v.videoHeight : poster.naturalHeight;
      if (!sw0 || !sh0) return;
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (!w || !h) return;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
      // the same crop as object-fit: cover
      const scale = Math.max(w / sw0, h / sh0);
      const sw = w / scale;
      const sh = h / scale;
      ctx.drawImage(src, (sw0 - sw) / 2, (sh0 - sh) / 2, sw, sh, 0, 0, w, h);
      const img = ctx.getImageData(0, 0, w, h);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const luma = 0.299 * r + 0.587 * g + 0.114 * b;
        if (luma < KEY.lumaFrom) {
          d[i + 3] = 0;
          continue;
        }
        d[i + 3] = 255 * smooth(KEY.lumaFrom, KEY.lumaTo, luma) * smooth(KEY.warmFrom, KEY.warmTo, r - b);
      }
      ctx.putImageData(img, 0, 0);
    };

    // redraw on every frame the video actually presents, so the layer can never show a different moment
    // than the film under it (seeked events are skipped when seeks come fast)
    let frameHandle = 0;
    const rvfc = typeof v.requestVideoFrameCallback === "function";
    const onFrame = () => {
      draw();
      frameHandle = v.requestVideoFrameCallback(onFrame);
    };
    if (rvfc) frameHandle = v.requestVideoFrameCallback(onFrame);

    poster.addEventListener("load", draw);
    v.addEventListener("loadeddata", draw);
    v.addEventListener("seeked", draw);
    window.addEventListener("resize", draw);
    draw();
    return () => {
      if (rvfc) v.cancelVideoFrameCallback(frameHandle);
      poster.removeEventListener("load", draw);
      v.removeEventListener("loadeddata", draw);
      v.removeEventListener("seeked", draw);
      window.removeEventListener("resize", draw);
    };
  }, []);

  useEffect(() => {
    const root = section.current;
    const v = video.current;
    if (!root || !v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const beats = [...root.querySelectorAll<HTMLElement>("[data-beat]")].map((el) => ({
      el,
      lines: [...el.querySelectorAll<HTMLElement>(".film__line > span")],
    }));
    const opening = root.querySelector<HTMLElement>(".film__opening");
    const name = root.querySelector<HTMLElement>(".film__name");
    // each letter gets its own drift for the dissolve: outward from the middle, a little up or down, a turn
    const letters = name ? [...name.querySelectorAll<HTMLElement>(".film__ch")] : [];
    const mid = (letters.length - 1) / 2;
    const drift = letters.map((_, i) => {
      const r = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
      const rnd = r - Math.floor(r);
      return { x: (i - mid) * 0.045, y: (rnd - 0.65) * 0.6, turn: (rnd - 0.5) * 30, lag: Math.abs(i - mid) / Math.max(1, mid) * 0.6 };
    });
    const canvas = cut.current;
    const hint = root.querySelector<HTMLElement>(".film__hint");
    let target = 0;
    let shown = 0;
    let raf = 0;

    const read = () => {
      const r = root.getBoundingClientRect();
      const run = root.offsetHeight - window.innerHeight;
      target = clamp(-r.top / run) * FILM_SECONDS;
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const frame = () => {
      raf = 0;
      shown += (target - shown) * 0.16;
      if (Math.abs(target - shown) < 0.01) shown = target;
      if (v.readyState >= 1 && Math.abs(v.currentTime - shown) > 0.02) v.currentTime = Math.min(shown, FILM_SECONDS - 0.05);

      // the opening title lifts away as the camera leaves space
      const out = ease(clamp((shown - TITLE_OUT.from) / (TITLE_OUT.to - TITLE_OUT.from)));
      if (opening) {
        opening.style.opacity = String(1 - out);
        opening.style.transform = `translateY(${-60 * out}px)`;
        opening.style.visibility = out >= 1 ? "hidden" : "visible";
      }
      // the name scatters with the Buddha: the letters drift apart, blur and fade, the outer ones last
      if (name) {
        let gone = true;
        letters.forEach((el, i) => {
          const d = drift[i];
          const t = ease(clamp((shown - DISSOLVE.from - d.lag) / (DISSOLVE.to - DISSOLVE.from - 0.6)));
          el.style.transform = t > 0 ? `translate(${d.x * t * 100}vw, ${d.y * t * 40}vh) rotate(${d.turn * t}deg) scale(${1 + t * 0.35})` : "";
          el.style.filter = t > 0 ? `blur(${(t * 14).toFixed(1)}px)` : "";
          el.style.opacity = String(1 - Math.pow(t, 1.8));
          if (t < 1) gone = false;
        });
        name.style.visibility = gone ? "hidden" : "visible";
      }
      if (canvas) {
        canvas.style.opacity = String(1 - out);
        if (out >= 1) canvas.style.visibility = "hidden";
      }
      if (hint) hint.style.opacity = String(1 - clamp(shown / 1.5));

      // each line rises out of its mask on the way in and leaves upward on the way out
      beats.forEach(({ el, lines }, i) => {
        const b = BEATS[i];
        let any = false;
        lines.forEach((line, k) => {
          const lag = k * STAGGER * FADE;
          const inT = ease(clamp((shown - b.from - lag) / FADE));
          const outT = ease(clamp((shown - (b.to - FADE) + lag) / FADE));
          const y = outT > 0 ? -105 * outT : 105 * (1 - inT);
          line.style.transform = `translateY(${y}%)`;
          if (inT > 0 && outT < 1) any = true;
        });
        el.style.visibility = any ? "visible" : "hidden";
      });
      if (shown !== target) raf = requestAnimationFrame(frame);
    };

    // iOS paints a scrubbed video only after it has played once.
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
    <section ref={section} className="hero film" data-enter aria-labelledby="hero-h">
      <div className="film__stage">
        <video
          ref={video}
          className="film__video"
          src="/video/hero.mp4"
          poster="/images/hero-poster.jpg"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="film__shade" />

        <p className="film__name" aria-hidden="true">
          {wordmark.split(" ").map((word, w, all) => {
            const start = all.slice(0, w).join(" ").length + (w ? 1 : 0);
            return (
              <span key={w} className="film__word">
                {[...word].map((ch, k) => (
                  <span key={k} className="film__ch" style={{ ["--i" as string]: start + k }}>
                    {ch}
                  </span>
                ))}
              </span>
            );
          })}
        </p>
        <canvas ref={cut} className="film__cut" aria-hidden="true" />

        <div className="wrap film__opening">
          <p className="film__greeting">{greeting}</p>
          <h1 id="hero-h">{title}</h1>
          <div className="film__actions">
            <a className="btn btn--primary" href={primaryHref}>
              {primaryLabel}
            </a>
            <a className="film__secondary" href={secondaryHref}>
              {secondaryLabel}
              <span aria-hidden="true">?</span>
            </a>
          </div>
        </div>

        {BEATS.map((b) => (
          <p
            key={b.from}
            data-beat=""
            aria-hidden="true"
            className={`film__beat film__beat--${b.place}`}
          >
            {b.lines.map((l) => (
              <span key={l} className="film__line">
                <span>{l}</span>
              </span>
            ))}
          </p>
        ))}

        <p className="film__hint" aria-hidden="true">
          <span className="film__hint-line" />
          Scroll
        </p>
      </div>
    </section>
  );
}
