import { VideoLightbox } from "@/components/ui/VideoLightbox";
import type { ImageAsset } from "@/types/domain";

type Video = { youtubeId: string; title: string; thumbnail: string };

/**
 * About and the teachers in one section: the founder's statement set large beside his portrait, then the two
 * guides as rows, with the founder's film one click away. #teachers stays the anchor the nav links to.
 */
export function About({ founder, founderFilm }: { founder: ImageAsset; founderFilm: Video | null }) {
  return (
    <section className="sec sec--about" id="about" aria-labelledby="about-h">
      <div className="container">
        <div className="founder">
          <div className="founder__text">
            <h2 id="about-h" className="founder__statement">
              Dr. Deepak Mittal founded Divine Soul Yoga in the foothills of the Himalayas and opened its first Dutch
              studio in Amsterdam in March 2021.
            </h2>
            <p className="lead">He teaches yoga, Vipassana and healing to people who have never meditated before.</p>
          </div>
          <figure className="founder__portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={founder.src} alt={founder.alt} width={founder.width} height={founder.height} loading="lazy" />
          </figure>
        </div>

        <div className="guides" id="teachers">
          <h2 id="teachers-h" className="guides__head">
            Guides to inner peace
          </h2>
          <dl className="guides__rows">
            <div>
              <dt>Dr. Deepak Mittal</dt>
              <dd>Founder. Leads the retreats.</dd>
            </div>
            <div>
              <dt>Dr. Amit Khanna</dt>
              <dd>Physiotherapist and yoga therapist. Leads the one-to-one therapy.</dd>
            </div>
          </dl>
          {founderFilm && (
            <VideoLightbox video={founderFilm} className="btn btn--quiet guides__film">
              Watch Dr. Mittal&apos;s film
            </VideoLightbox>
          )}
        </div>
      </div>
    </section>
  );
}
