"use client";

import { useEffect, useRef } from "react";
import type { Location, Row } from "@/types/domain";

/** The lotus film: 8 s at 1280x720, the bloom in its first 3 s. Scroll spends the first 42% of its run on the bloom. */
const FILM = { seconds: 8, bloomEnd: 3.0, bloomShare: 0.42, w: 1280, h: 720 };
/** Petal tips of the open flower, in film pixels: each annotation's line starts at one. Left for the times, right for the prices. */
const TIPS_LEFT: [number, number][] = [[425, 215], [312, 328], [372, 470], [600, 540]];
const TIPS_RIGHT: [number, number][] = [[790, 210], [915, 255], [995, 352], [890, 515]];
/** The annotations arrive in pairs while the flower opens: one time on the left and one price on the right together. */
const FIRST = 0.12;
const STEP = 0.09;
const RISE = 0.07;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function Note({ row, at, side, i }: { row: Row; at: number; side: "left" | "right"; i: number }) {
  return (
    <li className={`note note--${side}`} data-at={at} style={{ ["--slot" as string]: i }}>
      {row.kicker && <span className="note__kicker">{row.kicker}</span>}
      <span className="note__value">{row.value}</span>
      <span className="note__name">{row.name}</span>
      {row.detail && <span className="note__detail">{row.detail}</span>}
    </li>
  );
}

/**
 * Classes: a lotus blooming in a brass urli on the studio floor, scrubbed by the scroll. The flower opens first;
 * then gold lines draw out from its petal tips, one by one, each to a time (left) or a price (right), set as plain
 * type over the room like a botanical plate. Scrolling up closes the flower again.
 * Phones and reduced motion get the open flower and the two lists.
 */
export function Classes({
  times,
  prices,
  location,
  types,
  bookingUrl,
}: {
  times: Row[];
  prices: Row[];
  location: Location;
  types: string[];
  bookingUrl: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = stage.current;
    const v = video.current;
    if (!root || !v) return;
    const still = () => window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 899px)").matches;
    const pin = root.querySelector<HTMLElement>(".lotus-film__pin")!;
    const svg = root.querySelector<SVGSVGElement>(".lotus-film__lines")!;
    const notes = [...root.querySelectorAll<HTMLElement>(".note")];
    const lines = notes.map(() => {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      path.setAttribute("pathLength", "1");
      dot.setAttribute("r", "4");
      g.append(path, dot);
      svg.append(g);
      return { g, path, dot };
    });
    let target = 0;
    let shown = 0;
    let raf = 0;

    const filmTime = (p: number) =>
      p < FILM.bloomShare
        ? (p / FILM.bloomShare) * FILM.bloomEnd
        : FILM.bloomEnd + ((p - FILM.bloomShare) / (1 - FILM.bloomShare)) * (FILM.seconds - FILM.bloomEnd - 0.05);

    // the lines: from each petal tip (where the film, drawn with object-fit cover, puts it) to its note's inner edge
    const layout = () => {
      const box = pin.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      const vr = v.getBoundingClientRect(); // the film keeps its own 16:9, so its pixels map straight onto the frame
      const s = vr.width / FILM.w;
      const ox = vr.left - box.left;
      const oy = vr.top - box.top;
      let l = 0;
      let r = 0;
      notes.forEach((n, i) => {
        const left = n.classList.contains("note--left");
        const [fx, fy] = left ? TIPS_LEFT[l++ % 4] : TIPS_RIGHT[r++ % 4];
        const tx = ox + fx * s;
        const ty = oy + fy * s;
        const moved = n.style.transform; // measure where the note settles, not where it is sliding in from
        n.style.transform = "";
        const nb = n.getBoundingClientRect();
        const fig = n.querySelector(".note__value")!.getBoundingClientRect(); // the line meets the note at its figure
        n.style.transform = moved;
        const ex = (left ? nb.right + 14 : nb.left - 14) - box.left;
        const ey = fig.top + fig.height / 2 - box.top;
        const elbow = ex + (left ? 28 : -28);
        lines[i].path.setAttribute("d", `M${tx.toFixed(1)} ${ty.toFixed(1)} L${elbow.toFixed(1)} ${ey.toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)}`);
        lines[i].dot.setAttribute("cx", tx.toFixed(1));
        lines[i].dot.setAttribute("cy", ty.toFixed(1));
      });
    };

    const frame = () => {
      raf = 0;
      if (still()) {
        root.classList.remove("is-live");
        notes.forEach((n) => {
          n.style.transform = "";
          n.style.opacity = "";
        });
        return;
      }
      if (!root.classList.contains("is-live")) {
        root.classList.add("is-live");
        layout();
      }
      shown += (target - shown) * 0.16;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      const t = filmTime(shown);
      // one seek at a time, so the bloom never stutters
      if (v.readyState >= 1 && !v.seeking && Math.abs(v.currentTime - t) > 0.01) v.currentTime = t;

      let newest = -1;
      notes.forEach((n, i) => {
        const at = Number(n.dataset.at);
        const line = clamp((shown - at) / RISE); // the line draws out first
        const k = ease(clamp((shown - at - RISE * 0.55) / RISE)); // then the note settles
        const dir = n.classList.contains("note--left") ? 1 : -1;
        lines[i].path.style.strokeDashoffset = (1 - line).toFixed(3);
        lines[i].g.style.opacity = line > 0 ? "1" : "0";
        n.style.transform = `translate3d(${((1 - k) * dir * 24).toFixed(1)}px, 0, 0)`;
        n.style.opacity = k.toFixed(3);
        if (line > 0.5) newest = i;
      });
      lines.forEach((ln, i) => ln.g.classList.toggle("is-newest", i === newest && shown < 0.96));
      if (shown !== target || Math.abs(v.currentTime - t) > 0.01) raf = requestAnimationFrame(frame);
    };

    const read = () => {
      const r = root.getBoundingClientRect();
      const stick = parseFloat(getComputedStyle(pin).top) || 0;
      const run = root.offsetHeight - pin.offsetHeight;
      target = clamp((stick - r.top) / Math.max(1, run));
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const resize = () => {
      if (root.classList.contains("is-live")) layout();
      read();
    };

    // iOS paints a scrubbed video only after it has played once
    const unlock = () => v.play().then(() => v.pause()).catch(() => {});
    window.addEventListener("touchstart", unlock, { once: true, passive: true });
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", resize);
    document.fonts?.ready.then(resize);
    read();
    return () => {
      cancelAnimationFrame(raf);
      lines.forEach((ln) => ln.g.remove());
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", resize);
      window.removeEventListener("touchstart", unlock);
    };
  }, []);

  return (
    <section className="section" id="classes" aria-labelledby="classes-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <h2 id="classes-h">Same mat at 7 am <em>and 6 pm</em></h2>
          <p>
            Classes and prices at {location.street}, near Amsterdam RAI station.{" "}
            <a className="link" href={bookingUrl}>
              See the live schedule
            </a>
          </p>
        </div>
      </div>

      <div className="lotus-film" ref={stage}>
        <div className="lotus-film__pin">
          {/* the room continues behind the film, out of focus */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lotus-film__room" src="/images/lotus-bloom.jpg" alt="" aria-hidden="true" />
          <video
            ref={video}
            className="lotus-film__video"
            src="/video/lotus.mp4"
            poster="/images/lotus-bloom.jpg"
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          />
          <div className="lotus-film__shade" aria-hidden="true" />
          <svg className="lotus-film__lines" aria-hidden="true" />
          <div className="lotus-film__notes">
            <div className="notes notes--left">
              <p className="notes__label">Times</p>
              <ul>
                {times.map((row, i) => (
                  <Note key={row.name} row={row} at={FIRST + i * STEP} side="left" i={i} />
                ))}
              </ul>
            </div>
            <div className="notes notes--right">
              <p className="notes__label">Prices</p>
              <ul>
                {prices.map((row, i) => (
                  <Note key={row.name} row={row} at={FIRST + i * STEP} side="right" i={i} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="class-band" data-band aria-hidden="true">
          <p>
            {[...types, ...types, ...types].map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
