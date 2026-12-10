"use client";

import { useEffect } from "react";

/**
 * Two small states for the bar: is-scrolled once the page has moved (a softer, translucent ground), and the gold
 * underline on the link whose section is in view (aria-current="location"). Nothing else changes.
 */
export function NavState() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("header.nav");
    if (!nav) return;
    const links = [...nav.querySelectorAll<HTMLAnchorElement>(".nav__links .nav__link")];
    const byId = new Map<string, HTMLAnchorElement>();
    links.forEach((a) => {
      const id = a.getAttribute("href")?.split("#")[1];
      if (id) byId.set(id, a);
    });
    const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    let raf = 0;
    const update = () => {
      raf = 0;
      nav.classList.toggle("is-scrolled", window.scrollY > 24);
      // the section under the middle of the screen
      const mid = window.innerHeight * 0.5;
      let current: string | null = null;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) current = s.id;
      }
      links.forEach((a) => a.removeAttribute("aria-current"));
      if (current) byId.get(current)?.setAttribute("aria-current", "location");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
