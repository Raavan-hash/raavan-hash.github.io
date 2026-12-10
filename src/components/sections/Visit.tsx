import { Fragment, type CSSProperties } from "react";
import { Ornament } from "@/components/motion/Ornament";
import type { Hours, Location } from "@/types/domain";

/** The photograph's outline, in its own box (0..1): three shapes with the same commands, so it can morph. */
const BLOB = [
  "M0.12,0.10 C0.30,0.02 0.60,0.06 1,0.04 L1,0.86 C0.85,0.92 0.70,1.00 0.52,0.96 C0.36,0.93 0.24,0.84 0.16,0.72 C0.06,0.58 0.08,0.46 0.04,0.34 C0.01,0.24 0.03,0.15 0.12,0.10 Z",
  "M0.15,0.07 C0.34,0.03 0.62,0.02 1,0.06 L1,0.90 C0.86,0.97 0.68,0.98 0.50,0.94 C0.33,0.90 0.22,0.80 0.13,0.68 C0.05,0.56 0.10,0.43 0.06,0.31 C0.03,0.21 0.06,0.12 0.15,0.07 Z",
  "M0.10,0.13 C0.28,0.04 0.58,0.09 1,0.03 L1,0.84 C0.84,0.90 0.72,0.99 0.55,0.97 C0.38,0.96 0.26,0.87 0.18,0.75 C0.09,0.61 0.05,0.49 0.03,0.37 C0.00,0.26 0.02,0.18 0.10,0.13 Z",
];
const loop = (a: number, b: number, c: number) => [BLOB[a], BLOB[b], BLOB[c], BLOB[a]].join(";");
const EASE = "0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1";

const Icon = {
  pin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 17h.01M12 17h.01" strokeLinecap="round" />
    </svg>
  ),
  car: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M5 16V11l2-5h10l2 5v5M3.5 16h17v3h-3v-1.5h-11V19h-3v-3Z" strokeLinejoin="round" />
      <path d="M7.5 13h.01M16.5 13h.01" strokeLinecap="round" strokeWidth="2.6" />
    </svg>
  ),
  meal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 13h16a8 8 0 0 1-16 0ZM9 9c0-1.5 1-1.5 1-3M13 9c0-1.5 1-1.5 1-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  lotus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 5c2 2.3 2 6.5 0 9-2-2.5-2-6.7 0-9ZM12 14c-2.5 1.5-6 1.5-8.5-.5 1.5-3 4.5-4 7-3M12 14c2.5 1.5 6 1.5 8.5-.5-1.5-3-4.5-4-7-3M5 18h14" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  nav: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M21 3 3 10.5l7.5 3 3 7.5L21 3Z" strokeLinejoin="round" />
    </svg>
  ),
  out: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

/**
 * Visit: the farmhouse in a living frame. The words on the left (the address, the hours, what the house offers,
 * the way there); the photograph on the right inside an outline that slowly breathes, a pale layer moving behind it
 * out of step, a branch turning over the corner, and soft waves drifting along the foot.
 */
export function Visit({ location, hours, studio }: { location: Location; hours: Hours[]; studio: Location }) {
  return (
    <section className="sm sm-vf" id="visit" data-place="visit" aria-labelledby="visit-h" data-scroll="view">
      {/* the moving outline, shared by the photograph's clip */}
      <svg className="vf-defs" width="0" height="0" aria-hidden="true" data-smil="">
        <defs>
          <clipPath id="vf-blob" clipPathUnits="objectBoundingBox">
            <path d={BLOB[0]}>
              <animate attributeName="d" dur="14s" repeatCount="indefinite" values={loop(0, 1, 2)} calcMode="spline" keySplines={EASE} />
            </path>
          </clipPath>
        </defs>
      </svg>

      <div className="wrap vf-grid">
        <div className="vf-text">
          <h2 id="visit-h" className="vf-title" data-reveal="" style={{ "--d": "0ms" } as CSSProperties}>
            <span className="vf-title__l1">Visit the</span>
            <span className="vf-title__l2">
              <em>Divine Peace</em>
            </span>
          </h2>

          <p className="vf-lead" data-reveal="" style={{ "--d": "120ms" } as CSSProperties}>
            A thatched farmhouse in the forest of Hollandsche Rading, where every retreat is held.
          </p>

          <div className="vf-info" data-reveal="" style={{ "--d": "240ms" } as CSSProperties}>
            <div className="vf-addr">
              <span className="vf-ico vf-ico--pin">{Icon.pin}</span>
              <address>
                <a href={location.mapsUrl}>
                  {location.street}
                  <br />
                  {location.postcode} {location.town}
                </a>
              </address>
            </div>
            <div className="vf-hours">
              <p className="vf-hours__head">
                <span className="vf-hours__ico">{Icon.calendar}</span>
                Open for retreats
              </p>
              <dl className="hours" data-tz="Europe/Amsterdam">
                {hours.map((h) => (
                  <Fragment key={h.days}>
                    <dt data-days={h.dataDays}>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </Fragment>
                ))}
              </dl>
            </div>
          </div>

          <ul className="vf-feats" data-reveal="" style={{ "--d": "360ms" } as CSSProperties}>
            <li>
              <span className="vf-ico">{Icon.car}</span>
              <span>
                <strong>Parking</strong> included for guests
              </span>
            </li>
            <li>
              <span className="vf-ico">{Icon.meal}</span>
              <span>
                <strong>Three meals</strong> cooked at the house
              </span>
            </li>
            <li>
              <span className="vf-ico">{Icon.lotus}</span>
              <span>
                <strong>Practice hall</strong> with a fireplace
              </span>
            </li>
          </ul>

          <div className="vf-actions" data-reveal="" style={{ "--d": "480ms" } as CSSProperties}>
            <a className="vf-btn" href="/getting-here">
              Get directions
              <span className="vf-btn__arrow">{Icon.arrow}</span>
            </a>
            <a className="vf-studio" href={studio.mapsUrl} aria-label={`Classes at ${studio.street}, ${studio.town}, on the map`}>
              <span className="vf-studio__nav">{Icon.nav}</span>
              <span className="vf-studio__text">
                {studio.street}, {studio.town}
              </span>
              <span className="vf-studio__out">{Icon.out}</span>
            </a>
          </div>
        </div>

        <div className="vf-visual" data-reveal="">
          {/* the pale layer behind the photograph, breathing out of step with it */}
          <svg className="vf-under" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" data-smil="">
            <path d={BLOB[1]} fill="url(#vf-under-fill)">
              <animate attributeName="d" dur="17s" repeatCount="indefinite" values={loop(1, 2, 0)} calcMode="spline" keySplines={EASE} />
            </path>
            <defs>
              <linearGradient id="vf-under-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f6eadb" />
                <stop offset="1" stopColor="#e3c79c" />
              </linearGradient>
            </defs>
          </svg>
          <figure className="vf-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/visit-farmhouse.webp" alt="The thatched farmhouse across its lawn, with the terrace in front" />
          </figure>
          <Ornament kind="lotus" className="vf-orn" />
        </div>
      </div>

      {/* soft waves along the foot, drifting at two speeds */}
      <div className="vf-waves" aria-hidden="true">
        <span className="vf-wave vf-wave--back" />
        <span className="vf-wave vf-wave--front" />
      </div>
    </section>
  );
}
