import Link from "next/link";
import type { NavCard, SiteInfo } from "@/types/domain";

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** nav-cards (dealt): the first word opens a panel of photograph cards; the main action is the one button. */
export function Header({ site, cards }: { site: SiteInfo; cards: NavCard[] }) {
  const [first, ...rest] = site.nav;
  return (
    <header className="nav">
      <span className="nav__progress" aria-hidden="true" />
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <Link className="nav__logo" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand-mark.webp" alt="" width={32} height={32} style={{ borderRadius: "50%" }} />
          {site.name}
        </Link>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href={first.href}>
              {first.label} <Chev />
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                {cards.map((c) => (
                  <a key={c.title} className="menu-card span-4" href={c.href}>
                    <div className="panel">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="frame__img" src={c.image.src} alt={c.image.alt} loading="lazy" />
                    </div>
                    <span className="t-card">{c.title}</span>
                    <span className="t-small muted">{c.line}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          {rest.map((n) => (
            <div key={n.href} className="nav__item">
              <a className="nav__link" href={n.href}>
                {n.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={site.mainAction.href}>
            {site.mainAction.label}
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
