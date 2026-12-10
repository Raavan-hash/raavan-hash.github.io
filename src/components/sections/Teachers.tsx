import type { CSSProperties } from "react";
import { Title } from "@/components/motion/Title";
import { VideoLightbox } from "@/components/ui/VideoLightbox";

type Video = { youtubeId: string; title: string; thumbnail: string };

const LEFT = [
  { src: "/images/teachers.webp", alt: "Dr. Deepak Mittal with retreat guests in the studio", r: "4 / 5" },
  { src: "/images/classes-group.webp", alt: "A class at the Amsterdam studio", r: "3 / 4" },
  { src: "/images/chapter-sit.webp", alt: "Guests sitting in meditation in the hall", r: "1 / 1" },
];
const RIGHT = [
  { src: "/images/founder-group.webp", alt: "Dr. Deepak Mittal with a group of participants", r: "1 / 1" },
  { src: "/images/retreats-group.webp", alt: "A retreat group practising together", r: "4 / 5" },
  { src: "/images/intro-hall.webp", alt: "The light practice hall at the farmhouse", r: "3 / 4" },
];

/**
 * Teachers: "the gallery". The words hold in the middle of the screen while two columns of photographs pass the
 * edges at different speeds: the left one faster than the page, the right one slower.
 */
export function Teachers({ founderFilm }: { founderFilm: Video | null }) {
  const col = (items: typeof LEFT, speed: number) => (
    <div className="sm-teach__col" style={{ "--speed": speed } as CSSProperties}>
      {items.map((p) => (
        <figure key={p.src} className="sm-teach__card" style={{ aspectRatio: p.r }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.src} alt={p.alt} loading="lazy" />
        </figure>
      ))}
    </div>
  );
  return (
    <section className="sm sm-teach" id="teachers" aria-labelledby="teachers-h" data-scroll="pin">
      <div className="sm-teach__pin">
        <span className="sm-breath" aria-hidden="true">
          <span />
          <span />
          <span />
          <span className="sm-breath__dot" />
        </span>
        <div className="sm-teach__words">
          <Title id="teachers-h" parts={[{ t: "Guides to" }, { t: "inner peace", em: true }]} />
          <ul className="sm-teach__guides" data-reveal="">
            <li>
              <span className="sm-teach__mono" aria-hidden="true">
                DM
              </span>
              <span>
                <strong>Dr. Deepak Mittal</strong>
                Founder. Leads the retreats.
              </span>
            </li>
            <li>
              <span className="sm-teach__mono" aria-hidden="true">
                AK
              </span>
              <span>
                <strong>Dr. Amit Khanna</strong>
                Physiotherapist and yoga therapist. Leads the one-to-one therapy.
              </span>
            </li>
          </ul>
          {founderFilm && (
            <VideoLightbox video={founderFilm} className="sm-btn sm-btn--dark sm-teach__film">
              <span className="sm-btn__play" aria-hidden="true">
                <svg width="12" height="14" viewBox="0 0 16 18" fill="currentColor">
                  <path d="M15 9 1 17V1z" />
                </svg>
              </span>
              Watch Dr. Mittal&apos;s film
            </VideoLightbox>
          )}
        </div>
      </div>
      <div className="wrap sm-teach__cols">
        {col(LEFT, -0.7)}
        {col(RIGHT, 0.35)}
      </div>
    </section>
  );
}
