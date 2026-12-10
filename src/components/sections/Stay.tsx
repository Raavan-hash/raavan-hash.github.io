import type { CSSProperties } from "react";
import { Title } from "@/components/motion/Title";
import type { Chapter } from "@/types/domain";

/** A second, closer view of each step of the stay, framed beside the path on the card's open side. */
const DETAIL = [
  { src: "/images/stay-forest-path.webp", alt: "The lane through the woods towards the farmhouse" },
  { src: "/images/intro-practice-space.webp", alt: "Mats and cushions laid out in the hall, facing the garden" },
  { src: "/images/stay-patio.webp", alt: "Garden chairs on the patio under the trees" },
  { src: "/images/stay-kitchen.webp", alt: "The long dining table in the farmhouse kitchen" },
];

/**
 * Stay: "the deck". Four chapters of a retreat as cards that stick near the top one after another; each new card
 * slides over the last, and the ones underneath shrink back, a sliver of each still showing, like a deck dealt.
 * Each card's open side carries the retreat's path (where this step sits among the four) and a closer view of the step.
 */
export function Stay({ chapters }: { chapters: Chapter[] }) {
  const n = chapters.length;
  return (
    <section className="sm sm-stay" id="stay" aria-labelledby="stay-h">
      <div className="wrap sm-head">
        <div>
          <Title id="stay-h" parts={[{ t: "A retreat in" }, { t: "divine peace", em: true }]} />
        </div>
        <p className="sm-head__lead" data-reveal="">
          Four days of YogVipassana, from the drive in to the last sit.
        </p>
      </div>

      <ol className="wrap sm-deck" data-scroll="pin" style={{ "--n": n } as CSSProperties}>
        {chapters.map((c, i) => (
          <li key={c.title} className="sm-deck__slot" style={{ "--i": i } as CSSProperties}>
            <article className={`sm-deck__card sm-deck__card--${i % 4}`}>
              <div className="sm-deck__text">
                <p className="sm-deck__no">
                  {String(i + 1).padStart(2, "0")} <span>/ {String(n).padStart(2, "0")}</span>
                </p>
                <div className="sm-deck__mid">
                  <ol className="sm-deck__path" aria-hidden="true">
                    {chapters.map((s, k) => (
                      <li key={s.title} className={k < i ? "is-past" : k === i ? "is-now" : undefined}>
                        {s.title}
                      </li>
                    ))}
                  </ol>
                  {DETAIL[i % DETAIL.length] && (
                    <figure className="sm-deck__detail">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={DETAIL[i % DETAIL.length].src} alt={DETAIL[i % DETAIL.length].alt} loading="lazy" />
                    </figure>
                  )}
                </div>
                <h3 className="sm-deck__title">{c.title}</h3>
                <p className="sm-deck__body">{c.text}</p>
                {i === n - 1 && (
                  <a className="sm-btn sm-btn--light" href="#retreats">
                    See the retreat dates
                    <span className="sm-btn__chip" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M2 7h10M8 3l4 4-4 4" />
                      </svg>
                    </span>
                  </a>
                )}
              </div>
              <figure className="sm-deck__photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} loading="lazy" />
              </figure>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
