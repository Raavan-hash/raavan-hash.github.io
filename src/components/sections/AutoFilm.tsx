"use client";

import { useEffect, useRef, useState } from "react";
import { VideoLightbox } from "@/components/ui/VideoLightbox";

type Video = { youtubeId: string; title: string; thumbnail: string };

/**
 * The lead film playing by itself: once the card comes near the screen, a muted, looping, controls-free YouTube
 * player loads behind its title (the still shows until then, and stays under reduced motion). A click anywhere on
 * the card opens the film with sound in the usual player.
 */
export function AutoFilm({ video }: { video: Video }) {
  const box = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLive(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const id = video.youtubeId;
  const src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&vq=hd1080`;

  return (
    <div ref={box} className="sm-film sm-film--lead sm-film--auto">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={video.thumbnail} alt="" loading="lazy" />
      {live && (
        <iframe
          className="sm-film__live"
          data-shown={shown || undefined}
          // the still stays until the player has had a moment to start, so the card never flashes black
          onLoad={() => window.setTimeout(() => setShown(true), 1200)}
          src={src}
          title={`${video.title} (playing without sound)`}
          allow="autoplay; encrypted-media; picture-in-picture"
          tabIndex={-1}
          aria-hidden="true"
        />
      )}
      <span className="sm-film__title">{video.title}</span>
      <VideoLightbox video={video} className="sm-film__sound">
        <span className="sm-film__sound-label">Watch with sound</span>
      </VideoLightbox>
    </div>
  );
}
