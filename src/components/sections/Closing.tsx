import { Fragment, type CSSProperties } from "react";
import { Title } from "@/components/motion/Title";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { pageService } from "@/services/page.service";
import type { Hours, Location, SiteInfo } from "@/types/domain";

/**
 * The close and the footer in one, on the plum ground: the last call to book, then the name set across the whole
 * width, its letters rising one after another as the footer comes up the screen, then the address, contact and hours.
 */
export async function Closing({
  site,
  location,
  hours,
  fromPrice,
}: {
  site: SiteInfo;
  location: Location;
  hours: Hours[];
  fromPrice: string;
}) {
  const pages = await pageService.getLinks();
  return (
    <footer className="sm sm-dark sm-close" id="contact" aria-labelledby="close-h" data-scroll="enter">
      {/* golden light through the pines, deep under the plum */}
      <LoopVideo className="sm-close__film" src="/video/clips/close.mp4" poster="/video/clips/close.jpg" />

      <div className="wrap sm-close__cta">
        <div>
          <Title id="close-h" parts={[{ t: "Come home to" }, { t: "divine peace", em: true }]} />
          <p className="sm-close__lead" data-reveal="">
            Three and four days in Hollandsche Rading, from {fromPrice} a person.
          </p>
        </div>
        <a className="sm-btn sm-btn--gold sm-close__btn" href={site.mainAction.href}>
          {site.mainAction.label}
          <span className="sm-btn__chip" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2 7h10M8 3l4 4-4 4" />
            </svg>
          </span>
        </a>
      </div>

      <p className="sm-close__word" aria-hidden="true">
        {[...site.name].map((ch, i) => (
          <span key={i} className="sm-close__ch" style={{ "--i": i } as CSSProperties}>
            <span>{ch === " " ? " " : ch}</span>
          </span>
        ))}
      </p>

      <div className="wrap sm-close__info">
        <div>
          <h3 className="sm-close__label">The farmhouse</h3>
          <address className="sm-close__address">
            <a href={location.mapsUrl}>
              {location.street}, {location.town}
            </a>
          </address>
        </div>
        <div>
          <h3 className="sm-close__label">Contact</h3>
          <p className="sm-close__contact">
            <a className="sm-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="sm-link" href={`tel:${site.phone.replace(/\s/g, "")}`}>
              {site.phone}
            </a>
          </p>
        </div>
        <div>
          <h3 className="sm-close__label">Session hours</h3>
          <dl className="sm-close__hours">
            {hours.map((h) => (
              <Fragment key={h.days}>
                <dt>{h.days}</dt>
                <dd>{h.time}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
      </div>

      <nav className="wrap sm-close__pages" aria-label="More pages">
        {pages.map((p) => (
          <a key={p.href} className="sm-link" href={p.href}>
            {p.label}
          </a>
        ))}
      </nav>

      <div className="wrap sm-close__legal">
        <span>&copy; 2026 {site.name}</span>
        <nav className="sm-close__socials" aria-label="Social">
          {site.socials.map((s) => (
            <a key={s.href} href={s.href} aria-label={s.label}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/assets/icons/${s.label.toLowerCase()}.svg`} alt="" width={18} height={18} />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
