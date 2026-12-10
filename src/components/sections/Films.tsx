import { VideoLightbox } from "@/components/ui/VideoLightbox";

type Video = { youtubeId: string; title: string; thumbnail: string };

/** The client's own films as rows on the plum band: each title with its watch control, the channel at the foot. */
export function Films({ films, channelUrl }: { films: Video[]; channelUrl?: string }) {
  return (
    <section className="sec sec--films band" id="films" aria-labelledby="films-h">
      <div className="container">
        <div className="head head--split">
          <h2 id="films-h">Watch the practice</h2>
          <p className="lead">Classes, a chakra practice and International Yoga Day in Amsterdam.</p>
        </div>

        <ol className="films">
          {films.map((f) => (
            <li key={f.youtubeId} className="films__row">
              <span className="films__still">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.thumbnail} alt="" width={320} height={180} loading="lazy" />
              </span>
              <h3>{f.title}</h3>
              <VideoLightbox video={f} className="btn btn--on-band">
                Watch the film
              </VideoLightbox>
            </li>
          ))}
        </ol>

        {channelUrl && (
          <p className="sec__more">
            <a className="link" href={channelUrl}>
              See every film on YouTube
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
