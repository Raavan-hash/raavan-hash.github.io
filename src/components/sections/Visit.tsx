import { Fragment } from "react";
import type { Hours, Location } from "@/types/domain";

/**
 * Visit: hours and the address as a section of their own. The farmhouse photograph on the left, the facts a
 * visitor needs as a table on the right, and the way there as the one action.
 */
export function Visit({ location, hours, studio }: { location: Location; hours: Hours[]; studio: Location }) {
  return (
    <section className="sec sec--visit" id="visit" data-place="visit" aria-labelledby="visit-h">
      <div className="container visit">
        <figure className="visit__photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/visit-farmhouse.webp"
            alt="The thatched farmhouse across its lawn, with the terrace in front"
            width={1596}
            height={1064}
            loading="lazy"
          />
        </figure>

        <div className="visit__text">
          <h2 id="visit-h">Visit the Divine Peace</h2>
          <p className="lead">A thatched farmhouse in the forest of Hollandsche Rading, where every retreat is held.</p>

          <dl className="facts">
            <div>
              <dt>Address</dt>
              <dd>
                <address>
                  <a href={location.mapsUrl}>
                    {location.street}, {location.postcode} {location.town}
                  </a>
                </address>
              </dd>
            </div>
            <div>
              <dt>Open for retreats</dt>
              <dd>
                <dl className="hours" data-tz="Europe/Amsterdam">
                  {hours.map((h) => (
                    <Fragment key={h.days}>
                      <dt data-days={h.dataDays}>{h.days}</dt>
                      <dd className="num">{h.time}</dd>
                    </Fragment>
                  ))}
                </dl>
              </dd>
            </div>
            <div>
              <dt>Parking</dt>
              <dd>Included for retreat guests</dd>
            </div>
            <div>
              <dt>Classes</dt>
              <dd>
                <a href={studio.mapsUrl}>
                  {studio.street}, {studio.town}
                </a>
              </dd>
            </div>
          </dl>

          <a className="btn btn--primary" href="/getting-here">
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
