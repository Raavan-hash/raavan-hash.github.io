import { Fragment } from "react";
import type { Hours, Location, SiteInfo } from "@/types/domain";

/**
 * The footer, a mast: the booking once more, the name set across the width, then the address, contact and hours,
 * and the legal line with the socials.
 */
export function Closing({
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
  return (
    <footer className="foot" id="contact" aria-labelledby="close-h">
      <div className="container">
        <div className="foot__close">
          <div>
            <h2 id="close-h">Come home to divine peace</h2>
            <p className="lead">Three and four days in Hollandsche Rading, from {fromPrice} a person.</p>
          </div>
          <a className="btn btn--on-band" href={site.mainAction.href}>
            {site.mainAction.label}
          </a>
        </div>

        <p className="foot__mast" aria-hidden="true">
          {site.name}
        </p>

        <div className="foot__cols">
          <div>
            <h3>The farmhouse</h3>
            <address>
              <a href={location.mapsUrl}>
                {location.street}, {location.town}
              </a>
            </address>
          </div>
          <div>
            <h3>Contact</h3>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            </p>
          </div>
          <div>
            <h3>Session hours</h3>
            <dl className="hours">
              {hours.map((h) => (
                <Fragment key={h.days}>
                  <dt>{h.days}</dt>
                  <dd className="num">{h.time}</dd>
                </Fragment>
              ))}
            </dl>
          </div>
        </div>

        <div className="foot__legal">
          <p>&copy; 2026 {site.name}</p>
          <ul className="foot__social" aria-label="Social">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
