"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavCard, SiteInfo } from "@/types/domain";

/**
 * The nav, edge-aligned: the wordmark at the left edge, the page's destinations and the one booking action at
 * the right. "Retreats" opens the three ways in; on a phone everything sits behind one menu button.
 */
export function Header({ site, cards }: { site: SiteInfo; cards: NavCard[] }) {
  const [first, ...rest] = site.nav;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav" data-open={open || undefined}>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <div className="container nav__bar">
        <Link className="nav__mark" href="/" aria-label={`${site.name}, home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand-mark.webp" alt="" width={32} height={32} />
          <span>{site.name}</span>
        </Link>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav className="nav__menu" id="nav-menu" aria-label="Main">
          <details className="nav__ways">
            <summary>{first.label}</summary>
            <ul>
              {cards.map((c) => (
                <li key={c.title}>
                  <a href={c.href} onClick={() => setOpen(false)}>
                    <strong>{c.title}</strong>
                    <span>{c.line}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href="/retreats" onClick={() => setOpen(false)}>
                  <strong>Every date</strong>
                  <span>The full list of retreats</span>
                </a>
              </li>
            </ul>
          </details>
          {rest.map((n) => (
            <a key={n.href} className="nav__link" href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a className="btn btn--primary nav__action" href={site.mainAction.href}>
            {site.mainAction.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
