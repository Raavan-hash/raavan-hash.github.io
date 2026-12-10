import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/sections/Closing";
import { Header } from "@/components/sections/Header";
import { retreatService, type UpcomingRetreat } from "@/services/retreat.service";
import { siteService } from "@/services/site.service";

export const metadata: Metadata = {
  title: "All retreat dates: YogVipassana and 3 Days of Bliss | Divine Soul Yoga",
  description:
    "Every upcoming retreat at the farmhouse in Hollandsche Rading: YogVipassana (4 days, from €299) and 3 Days of Bliss (3 days, from €249), with nights, meals and daily practice included.",
};

type Group = { slug: string; first: UpcomingRetreat; dates: UpcomingRetreat[] };

/** The dates grouped under their programme, in the order the programmes first come up. */
function byProgramme(upcoming: UpcomingRetreat[]): Group[] {
  const map = new Map<string, Group>();
  for (const r of upcoming) {
    const g = map.get(r.programmeSlug);
    if (g) g.dates.push(r);
    else map.set(r.programmeSlug, { slug: r.programmeSlug, first: r, dates: [r] });
  }
  return [...map.values()];
}

/** Every upcoming retreat date, one block per programme: what it is, then each date with its own booking link. */
export default async function RetreatsPage() {
  const [site, navCards, upcoming, fromPrice, visit] = await Promise.all([
    siteService.getSiteInfo(),
    siteService.getNavCards(),
    retreatService.getUpcoming(60),
    retreatService.getLowestPrice(),
    siteService.getVisit(),
  ]);
  const groups = byProgramme(upcoming);

  return (
    <>
      <Header site={site} cards={navCards} />
      <main id="top">
        <section className="sec ra-head" aria-labelledby="ra-h">
          <div className="container">
            <p>
              <Link className="link" href="/#retreats">
                Back to the home page
              </Link>
            </p>
            <h1 id="ra-h">All retreat dates</h1>
            <p className="lead">
              {upcoming.length} upcoming retreats at the farmhouse in Hollandsche Rading.
            </p>
            <nav className="ra-jump" aria-label="Programmes">
              {groups.map((g) => (
                <a key={g.slug} className="btn btn--quiet" href={`#${g.slug}`}>
                  {g.first.programme}, {g.dates.length} dates
                </a>
              ))}
            </nav>
          </div>
        </section>

        {groups.map((g) => {
          const p = g.first;
          return (
            <section key={g.slug} className="sec ra-prog" id={g.slug} aria-labelledby={`ra-${g.slug}`}>
              <div className="container switch__panel ra-prog__grid">
                <div className="prog">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="prog__photo" src={p.photo.src} alt={p.photo.alt} width={p.photo.width} height={p.photo.height} loading="lazy" />
                  <p className="prog__word" lang="pi">
                    {p.word}
                  </p>
                  <h2 id={`ra-${g.slug}`} className="prog__name">
                    {p.programme}
                  </h2>
                  <p className="prog__meaning">{p.meaning}</p>
                  <dl className="prog__facts">
                    <div>
                      <dt>Length</dt>
                      <dd>
                        {p.days} days, {p.nights} nights
                      </dd>
                    </div>
                    <div>
                      <dt>Price</dt>
                      <dd>{p.priceLabel}</dd>
                    </div>
                    <div>
                      <dt>Practice</dt>
                      <dd>{p.pillars.join(", ")}</dd>
                    </div>
                    <div>
                      <dt>Format</dt>
                      <dd>{p.note}</dd>
                    </div>
                  </dl>
                </div>

                <table className="dates">
                  <caption className="visually-hidden">All dates for {p.programme}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Dates</th>
                      <th scope="col">Stay</th>
                      <th scope="col">Price</th>
                      <th scope="col">
                        <span className="visually-hidden">Book</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.dates.map((d) => (
                      <tr key={d.key}>
                        <th scope="row" className="dates__when">
                          {d.dateLabel}
                        </th>
                        <td>
                          {d.days} days, {d.nights} nights
                        </td>
                        <td className="num">{d.priceLabel}</td>
                        <td className="dates__act">
                          <a className="btn btn--quiet" href={d.bookingUrl} aria-label={`Book ${d.programme}, ${d.dateLabel}`}>
                            Book
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </main>
      <Closing site={site} location={visit.location} hours={visit.hours} fromPrice={fromPrice} />
    </>
  );
}
