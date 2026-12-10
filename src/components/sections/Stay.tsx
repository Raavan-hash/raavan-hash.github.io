import type { Chapter } from "@/types/domain";

/**
 * The stay: the hall across the full width with no head (the room, shown before it is described), then the four
 * steps of a retreat as a real ordered list, carried by type.
 */
export function Stay({ chapters }: { chapters: Chapter[] }) {
  const hall = chapters.find((c) => c.image.src.includes("hall")) ?? chapters[0];
  return (
    <section className="sec sec--stay" id="stay" aria-labelledby="stay-h">
      <figure className="room">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={hall.image.src} alt={hall.image.alt} width={hall.image.width} height={hall.image.height} loading="lazy" />
      </figure>

      <div className="container">
        <div className="head head--split">
          <h2 id="stay-h">A retreat in divine peace</h2>
          <p className="lead">Four days of YogVipassana, from the drive in to the last sit.</p>
        </div>

        <ol className="steps">
          {chapters.map((c) => (
            <li key={c.title} className="steps__item">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ol>

        <p className="sec__more">
          <a className="link" href="#retreats">
            See the retreat dates
          </a>
        </p>
      </div>
    </section>
  );
}
