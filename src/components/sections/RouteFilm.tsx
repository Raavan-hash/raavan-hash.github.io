"use client";

import { useEffect, useRef } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * RouteFilm: the walk from Hollandsche Rading station to the retreat centre as a 3D flight over the satellite map,
 * full screen and scrubbed by the scroll: scrolling down flies forward along the route, scrolling up flies back.
 * Nothing sits over the film and nothing in it can be clicked.
 */
export function RouteFilm({ src, poster, seconds, label }: { src: string; poster: string; seconds: number; label: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = stage.current;
    const v = video.current;
    if (!root || !v) return;
    let target = 0;
    let shown = 0;
    let raf = 0;
    const frame = () => {
      raf = 0;
      shown += (target - shown) * 0.16;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      const t = shown * (seconds - 0.05);
      if (v.readyState >= 1 && Math.abs(v.currentTime - t) > 0.01) v.currentTime = t;
      if (shown !== target) raf = requestAnimationFrame(frame);
    };
    const read = () => {
      const run = Math.max(1, root.offsetHeight - window.innerHeight);
      target = clamp(-root.getBoundingClientRect().top / run);
      if (!raf) raf = requestAnimationFrame(frame);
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
  }, [seconds]);

  return (
    <div className="routefilm" ref={stage}>
      <h1 className="sr-only">{label}</h1>
      <div className="routefilm__pin">
        <video ref={video} className="routefilm__video" src={src} poster={poster} muted playsInline preload="auto" aria-label={label} />
      </div>
    </div>
  );
}
