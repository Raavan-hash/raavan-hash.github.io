import { Title } from "@/components/motion/Title";
import { VideoLightbox } from "@/components/ui/VideoLightbox";

type Video = { youtubeId: string; title: string; thumbnail: string };

const PRACTICES = ["Yoga", "Vipassana", "Pranayama", "Healing", "Meditation"];

const Play = () => (
  <span className="sm-film__play" aria-hidden="true">
    <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor">
      <path d="M15 9 1 17V1z" />
    </svg>
  </span>
);

/**
 * Films: "the screening room". On the dark ground, a band of the practices in giant outlined type slides with the
 * scroll; the first film opens up to its full size as it comes on screen, the other two beside it.
 */
export function Films({ films, channelUrl }: { films: Video[]; channelUrl?: string }) {
  const [first, ...rest] = films;
  return (
    <section className="sm sm-dark sm-films" id="films" aria-labelledby="films-h">
      <div className="wrap sm-head">
        <div>
          <Title id="films-h" parts={[{ t: "Watch the" }, { t: "practice", em: true }]} />
        </div>
        <p className="sm-head__lead" data-reveal="">
          Classes, a chakra practice and International Yoga Day in Amsterdam.{" "}
          {channelUrl && (
            <a className="sm-link" href={channelUrl}>
              See every film on YouTube
            </a>
          )}
        </p>
      </div>

      <div className="sm-films__band" data-scroll="view" aria-hidden="true">
        <p>
          {[...PRACTICES, ...PRACTICES].map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </p>
      </div>

      <div className="wrap sm-films__grid" data-scroll="view">
        {first && (
          <VideoLightbox video={first} className="sm-film sm-film--lead">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={first.thumbnail} alt="" loading="lazy" />
            <span className="sm-film__title">{first.title}</span>
            <Play />
          </VideoLightbox>
        )}
        {rest.map((f) => (
          <VideoLightbox key={f.youtubeId} video={f} className="sm-film" >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.thumbnail} alt="" loading="lazy" />
            <span className="sm-film__title">{f.title}</span>
            <Play />
          </VideoLightbox>
        ))}
      </div>
    </section>
  );
}
