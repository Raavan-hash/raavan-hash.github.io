import { Title } from "@/components/motion/Title";
import { VideoLightbox } from "@/components/ui/VideoLightbox";
import { AutoFilm } from "./AutoFilm";
import { FilmsScroll } from "./FilmsScroll";

type Video = { youtubeId: string; title: string; thumbnail: string };

const Play = () => (
  <span className="sm-film__play" aria-hidden="true">
    <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor">
      <path d="M15 9 1 17V1z" />
    </svg>
  </span>
);

/**
 * Films: "the screening room". The chakra film starts full screen, playing by itself in HD without sound; as the page
 * scrolls it settles into its frame beside the heading, and once it has, the other films rise in as cards. A click
 * on any film opens it with sound.
 */
export function Films({ films, channelUrl }: { films: Video[]; channelUrl?: string }) {
  const [first, ...rest] = films;
  return (
    <FilmsScroll>
      <div className="wrap sm-head fls__head">
        <div>
          <Title id="films-h" parts={[{ t: "Watch the" }, { t: "practice", em: true }]} />
        </div>
        <p className="sm-head__lead">
          A chakra practice, the founder&apos;s story and International Yoga Day in Amsterdam.{" "}
          {channelUrl && (
            <a className="sm-link" href={channelUrl}>
              See every film on YouTube
            </a>
          )}
        </p>
      </div>

      {first && (
        <div className="fls__lead">
          <AutoFilm video={first} />
        </div>
      )}

      <div className="fls__cards">
        {rest.map((f, i) => (
          <VideoLightbox key={f.youtubeId} video={f} className={`sm-film fls__card fls__card--${i}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.thumbnail} alt="" loading="lazy" />
            <span className="sm-film__title">{f.title}</span>
            <Play />
          </VideoLightbox>
        ))}
      </div>
    </FilmsScroll>
  );
}
