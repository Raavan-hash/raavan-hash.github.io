"use client";

import { useEffect } from "react";

/**
 * The scroll engine for every section from Visit down. One passive scroll listener and one rAF loop write a
 * smoothed progress, --p (0 to 1), onto each [data-scroll] element; CSS turns --p into every transform.
 *
 *   data-scroll="pin"    a tall runway with a sticky stage: 0 when its top meets the screen's top, 1 when its foot meets the screen's foot
 *   data-scroll="h"      the same, and the runway is made as tall as its [data-track] is wide (a horizontal reel); writes --dist
 *   data-scroll="view"   0 when its top enters at the foot of the screen, 1 when its foot leaves at the top
 *   data-scroll="enter"  0 when its top enters at the foot of the screen, 1 when its top reaches the top
 *
 * [data-on="0.6"] inside one of them gets .is-on once --p passes that value (so hidden controls cannot be clicked).
 * A horizontal reel also gets --e, its arrival (0 as its top enters at the foot of the screen, 1 at the top).
 * In a horizontal reel each item of the track gets --c: its distance from the middle of the screen (-1..1), and a
 * [data-drag] area can be grabbed and flung with the cursor; the drag moves the page scroll, so the two stay one.
 * [data-reveal] anywhere gets .is-in once, as it comes into view.
 * Phones (under 900px) and reduced motion get no runways: CSS lays those sections out as plain pages.
 */
export function ScrollMotion() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("sm-js");
    const pageSections = [...document.querySelectorAll<HTMLElement>("main > section, footer.sm-close")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 900px)");
    const clamp = (v: number) => Math.min(1, Math.max(0, v));

    const items = [...document.querySelectorAll<HTMLElement>("[data-scroll]")].map((el) => ({
      el,
      mode: el.dataset.scroll ?? "view",
      track: el.querySelector<HTMLElement>("[data-track]"),
      ons: [...el.querySelectorAll<HTMLElement>("[data-on]")].map((o) => ({ o, at: Number(o.dataset.on) })),
      cur: -1,
      // a reel's lead-in: screens of scroll (in svh) held before the row starts to move, for its entrance
      preroll: Number(el.dataset.preroll ?? 0),
      prePx: 0,
    }));

    // the horizontal reels: the runway is as tall as the track is wide
    const size = () => {
      const live = wide.matches && !reduce.matches;
      root.classList.toggle("sm-live", live);
      items.forEach((it) => {
        if (it.mode !== "h" || !it.track) return;
        if (!live) {
          it.el.style.removeProperty("height");
          it.el.style.removeProperty("--dist");
          it.prePx = 0;
          return;
        }
        const dist = Math.max(0, it.track.scrollWidth - (it.track.parentElement?.clientWidth ?? window.innerWidth));
        it.prePx = (it.preroll / 100) * window.innerHeight;
        it.el.style.setProperty("--dist", `${dist}px`);
        it.el.style.height = `calc(100svh + ${it.preroll}svh + ${dist}px)`;
        // the ring: each card's way from its place in the row (with the row at rest) to the stage's middle
        const stage = it.track.closest<HTMLElement>(".sm-ret__stage") ?? it.el;
        const sr = stage.getBoundingClientRect();
        const shift = it.cur > 0 ? it.cur * dist : 0;
        it.el.style.setProperty("--R", `${Math.round(Math.min(sr.width, window.innerHeight) * 0.25)}px`);
        for (const card of it.track.children as HTMLCollectionOf<HTMLElement>) {
          const r = card.getBoundingClientRect();
          const cx = r.left + r.width / 2 + shift - sr.left;
          const cy = r.top + r.height / 2 - sr.top;
          card.style.setProperty("--cx0", `${(sr.width / 2 - cx).toFixed(1)}px`);
          card.style.setProperty("--cy0", `${(window.innerHeight * 0.62 - cy).toFixed(1)}px`);
        }
      });
    };

    const target = (it: (typeof items)[number]) => {
      const r = it.el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (it.mode === "h") return clamp((-r.top - it.prePx) / Math.max(1, r.height - vh - it.prePx));
      if (it.mode === "pin") return clamp(-r.top / Math.max(1, r.height - vh));
      if (it.mode === "enter") return clamp((vh - r.top) / vh);
      return clamp((vh - r.top) / (vh + r.height));
    };

    let raf = 0;
    const frame = () => {
      raf = 0;
      const snap = reduce.matches;
      let moving = false;
      const pageRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      root.style.setProperty("--scroll-progress", (window.scrollY / pageRange).toFixed(4));
      pageSections.forEach((section) => {
        const box = section.getBoundingClientRect();
        const distance = Math.max(1, window.innerHeight - box.height);
        section.style.setProperty("--section-progress", Math.min(1, Math.max(0, (window.innerHeight - box.top) / distance)).toFixed(4));
      });
      items.forEach((it) => {
        const t = target(it);
        if (it.cur < 0 || snap) it.cur = t;
        else it.cur += (t - it.cur) * 0.14;
        if (Math.abs(t - it.cur) < 0.0004) it.cur = t;
        else moving = true;
        it.el.style.setProperty("--p", it.cur.toFixed(4));
        if (it.mode === "h" && it.track) {
          // the arrival: 0 when the reel's top enters at the foot of the screen, 1 when it reaches the top
          const top = it.el.getBoundingClientRect().top;
          it.el.style.setProperty("--e", Math.min(1, Math.max(0, (window.innerHeight - top) / window.innerHeight)).toFixed(4));
          // the lead-in: 0 when the reel reaches the top, 1 when the row is about to move
          it.el.style.setProperty("--q", (it.prePx > 0 ? clamp(-top / it.prePx) : 1).toFixed(4));
          const vw = window.innerWidth;
          let mid: HTMLElement | null = null;
          let best = Infinity;
          for (const card of it.track.children as HTMLCollectionOf<HTMLElement>) {
            const r = card.getBoundingClientRect();
            const c = Math.max(-1, Math.min(1, (r.left + r.width / 2 - vw / 2) / (vw * 0.62)));
            card.style.setProperty("--c", c.toFixed(3));
            if (Math.abs(c) < best) {
              best = Math.abs(c);
              mid = card;
            }
          }
          // exactly one card is the one in the middle
          for (const card of it.track.children as HTMLCollectionOf<HTMLElement>) card.classList.toggle("is-mid", card === mid);
        }
        it.ons.forEach(({ o, at }) => o.classList.toggle("is-on", it.cur >= at || !wide.matches || snap));
      });
      if (moving) raf = requestAnimationFrame(frame);
    };
    const tick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const resize = () => {
      size();
      tick();
    };

    // one-shot reveals
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    // the reels can be grabbed: dragging sideways scrolls the page by the same distance (the runway is exactly
    // as tall as the track is wide), then the fling keeps going and slows; a drag never counts as a click
    const drags: (() => void)[] = [];
    items.forEach((it) => {
      const area = it.el.querySelector<HTMLElement>("[data-drag]");
      if (it.mode !== "h" || !area) return;
      let down = false;
      let moved = 0;
      let lastX = 0;
      let lastT = 0;
      let vel = 0;
      let fling = 0;
      let lo = 0;
      let hi = 0;
      const live = () => wide.matches && !reduce.matches;
      // a drag or a fling never leaves the reel: the page scroll stays between its first and last card
      const moveBy = (dy: number) => {
        const y = Math.min(hi, Math.max(lo, window.scrollY + dy));
        window.scrollTo(0, y);
        return y > lo && y < hi;
      };
      const onDown = (e: PointerEvent) => {
        if (!live() || e.button !== 0) return;
        cancelAnimationFrame(fling);
        down = true;
        moved = 0;
        vel = 0;
        const r = it.el.getBoundingClientRect();
        lo = r.top + window.scrollY + it.prePx;
        hi = lo + Math.max(0, r.height - window.innerHeight - it.prePx);
        lastX = e.clientX;
        lastT = performance.now();
        area.classList.add("is-dragging");
      };
      const onMove = (e: PointerEvent) => {
        if (!down) return;
        const dx = e.clientX - lastX;
        const now = performance.now();
        moved += Math.abs(dx);
        if (moved > 4) area.setPointerCapture?.(e.pointerId);
        moveBy(-dx);
        vel = vel * 0.7 + (-dx / Math.max(8, now - lastT)) * 0.3;
        lastX = e.clientX;
        lastT = now;
      };
      const onUp = () => {
        if (!down) return;
        down = false;
        area.classList.remove("is-dragging");
        let v = Math.max(-36, Math.min(36, vel * 16));
        const step = () => {
          if (Math.abs(v) < 0.4) return;
          if (!moveBy(v)) return;
          v *= 0.93;
          fling = requestAnimationFrame(step);
        };
        fling = requestAnimationFrame(step);
      };
      const onClick = (e: MouseEvent) => {
        if (moved > 6) {
          e.preventDefault();
          e.stopPropagation();
        }
      };
      area.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      area.addEventListener("click", onClick, true);
      drags.push(() => {
        cancelAnimationFrame(fling);
        area.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        area.removeEventListener("click", onClick, true);
      });
    });

    // arrow buttons step a reel by one card: on wide screens a smooth page scroll inside the reel's runway,
    // on phones the rail itself scrolls sideways
    items.forEach((it) => {
      if (it.mode !== "h" || !it.track) return;
      const track = it.track;
      it.el.querySelectorAll<HTMLButtonElement>("[data-reel]").forEach((btn) => {
        const onClick = () => {
          const first = track.children[0] as HTMLElement | undefined;
          const second = track.children[1] as HTMLElement | undefined;
          if (!first) return;
          const pitch = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
          const dir = btn.dataset.reel === "prev" ? -1 : 1;
          if (wide.matches && !reduce.matches) {
            const r = it.el.getBoundingClientRect();
            const lo = r.top + window.scrollY + it.prePx;
            const hi = lo + Math.max(0, r.height - window.innerHeight - it.prePx);
            const y = Math.min(hi, Math.max(lo, window.scrollY + dir * pitch));
            window.scrollTo({ top: y, behavior: "smooth" });
          } else {
            track.parentElement?.scrollBy({ left: dir * pitch, behavior: reduce.matches ? "auto" : "smooth" });
          }
        };
        btn.addEventListener("click", onClick);
        drags.push(() => btn.removeEventListener("click", onClick));
      });
    });

    // morphing outlines (SMIL) rest under reduced motion
    if (reduce.matches) document.querySelectorAll<SVGSVGElement>("svg[data-smil]").forEach((s) => s.pauseAnimations());

    size();
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", resize);
    wide.addEventListener("change", resize);
    reduce.addEventListener("change", resize);
    // images and fonts change the track's width once they arrive
    window.addEventListener("load", resize);
    document.fonts?.ready.then(resize);
    return () => {
      cancelAnimationFrame(raf);
      drags.forEach((d) => d());
      io.disconnect();
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", resize);
      window.removeEventListener("load", resize);
      wide.removeEventListener("change", resize);
      reduce.removeEventListener("change", resize);
    };
  }, []);
  return null;
}
