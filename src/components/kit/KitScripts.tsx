"use client";

import { useEffect } from "react";

const SCRIPTS = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];

/**
 * Loads the design kit's scripts (nav, hover layer, hero entrance, moments, hours). Rendered as the page's
 * last child, so its effect runs only once the whole page has hydrated, then waits for an idle moment:
 * the kit's DOM changes never collide with hydration.
 */
export function KitScripts() {
  useEffect(() => {
    const load = () => {
      if (document.querySelector("script[data-kit]")) return;
      for (const src of SCRIPTS) {
        const s = document.createElement("script");
        s.type = "module";
        s.src = src;
        s.dataset.kit = "";
        document.body.appendChild(s);
      }
    };
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(load, { timeout: 300 });
      return () => cancelIdleCallback(id);
    }
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, []);
  return null;
}
