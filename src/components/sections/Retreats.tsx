import type { UpcomingRetreat } from "@/services/retreat.service";

type Programme = {
  slug: string;
  name: string;
  word: string;
  meaning: string;
  pillars: string[];
  note: string;
  days: number;
  nights: number;
  priceLabel: string;
  dates: UpcomingRetreat[];
};

/** The upcoming dates grouped under their programme, in the order the programmes first come up. */
function byProgramme(upcoming: UpcomingRetreat[]): Programme[] {
  const map = new Map<string, Programme>();
  for (const r of upcoming) {
    const p = map.get(r.programmeSlug);
    if (p) p.dates.push(r);
    else
      map.set(r.programmeSlug, {
        slug: r.programmeSlug,
        name: r.programme,
        word: r.word,
        meaning: r.meaning,
        pillars: r.pillars,
        note: r.note,
        days: r.days,
        nights: r.nights,
        priceLabel: r.priceLabel,
        dates: [r],
      });
  }
  return [...map.values()];
}

/**
 * Retreats, a Switcher: one control for the two programmes, each state its practice beside every date as a row
 * that books. Plain radios and labels, so it works with scripting off and the first programme shows first.
 */
export function Retreats({ upcoming }: { upcoming: UpcomingRetreat[] }) {
  const programmes = byProgramme(upcoming);
  return (
    <section className="sec sec--retreats" id="retreats" aria-labelledby="retreats-h">
      <div className="container">
        <div className="head head--split">
          <h2 id="retreats-h">Days of deep stillness</h2>
          <p className="lead">Every retreat includes the nights, three meals a day and daily yoga, pranayama and meditation.</p>
        </div>

        <div className="switch">
          <div className="switch__control" role="radiogroup" aria-label="Retreat programme">
            {programmes.map((p, i) => (
              <label key={p.slug} className="switch__option">
                <input type="radio" name="programme" value={p.slug} defaultChecked={i === 0} />
                <span>{p.name}</span>
              </label>
            ))}
          </div>

          {programmes.map((p) => (
            <div key={p.slug} className="switch__panel" data-panel={p.slug}>
              <div className="prog">
                <p className="prog__word" lang="pi">
                  {p.word}
                </p>
                <h3 className="prog__name">{p.name}</h3>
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
                <caption className="visually-hidden">Upcoming dates for {p.name}</caption>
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
                  {p.dates.map((d) => (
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
          ))}
        </div>

        <p className="sec__more">
          <a className="link" href="/retreats">
            See all {upcoming.length} retreat dates
          </a>
        </p>
      </div>
    </section>
  );
}
