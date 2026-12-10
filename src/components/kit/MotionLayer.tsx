"use client";

import { useEffect } from "react";

/**
 * The page's motion below the hero (the client asked for a more animated site):
 *  - every section headline rises out of its mask, word by word
 *  - every photograph is uncovered upward from its frame, then drifts gently with the scroll
 *  - rows, panels and cards rise in a short cascade
 *  - the class names slide sideways with the scroll; the close's giant name rises letter by letter
 * Everything plays once, nothing is hidden before this script runs (html.ml-ready gates it), and
 * reduced motion leaves the page standing as written. Rendered last in the page, so it runs after hydration.
 */
const HEADINGS = "main > section:not(.hero):not(.sm) h2";
const RISE = [
  ".rows > li",
  "#visit .visit2__details > *",
  "#films .films2__item",
  "main > section:not(.hero) .section-head > p",
  "main > section:not(.hero) .section-head > div > *",
  "#about .t-label",
  "footer.closing .closing__links .grid > *",
  "footer.closing .section-head--split p, footer.closing .section-head--split .btn",
].join(", ");
const PHOTOS = ".pl-photo";

export function MotionLayer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const cleanups: (() => void)[] = [];

    // 1. split the headlines into masked words
    document.querySelectorAll<HTMLElement>(HEADINGS).forEach((h) => {
      if (h.dataset.mlSplit) return;
      h.dataset.mlSplit = "1";
      // each word keeps its <em> (the headline's italic accent)
      const words: { w: string; em: boolean }[] = [];
      h.childNodes.forEach((n) => {
        const em = n.nodeName === "EM";
        (n.textContent ?? "").split(/\s+/).filter(Boolean).forEach((w) => words.push({ w, em }));
      });
      h.setAttribute("aria-label", (h.textContent ?? "").trim());
      h.innerHTML = words
        .map(({ w, em }, i) => `<span class="ml-w" aria-hidden="true"><span style="--i:${i}">${em ? `<em>${w}</em>` : w}</span></span>`)
        .join(" ");
      h.classList.add("ml-split");
    });

    // 2. mark the blocks that rise, with a cascade inside each parent
    const groups = new Map<Element, number>();
    document.querySelectorAll<HTMLElement>(RISE).forEach((el) => {
      const parent = el.parentElement ?? document.body;
      const n = groups.get(parent) ?? 0;
      groups.set(parent, n + 1);
      el.classList.add("ml-rise");
      el.style.setProperty("--d", `${Math.min(n, 8) * 70}ms`);
    });
    document.querySelectorAll<HTMLElement>(PHOTOS).forEach((el) => el.classList.add("ml-photo"));

    // 3. reveal once on entering the screen
    root.classList.add("ml-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".ml-split, .ml-rise, .ml-photo, .close__word").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // 4. scroll-linked: photographs drift in their frames, the class band slides, the wide photo zooms out
    const drift = [...document.querySelectorAll<HTMLElement>("[data-drift]")];
    const bands = [...document.querySelectorAll<HTMLElement>("[data-band]")];
    const zooms = [...document.querySelectorAll<HTMLElement>("[data-zoom-out]")];
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      drift.forEach((img) => {
        const r = img.parentElement!.getBoundingClientRect();
        const p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 around the screen's middle
        img.style.setProperty("--drift", `${(-p * Number(img.dataset.drift)).toFixed(2)}%`);
      });
      bands.forEach((b) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty("--band", `${((vh - r.top) * -0.25).toFixed(1)}px`);
      });
      zooms.forEach((img) => {
        const r = img.parentElement!.getBoundingClientRect();
        const t = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height * 0.4)));
        img.style.setProperty("--zoom", (1.2 - 0.2 * t).toFixed(4));
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
