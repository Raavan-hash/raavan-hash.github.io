"use client";

import { useRef, useState, type ReactNode } from "react";

type Video = { youtubeId: string; title: string; thumbnail: string };

/**
 * A YouTube film that plays only on a click, in a native <dialog> (Esc and the button close it).
 * The player is not loaded until the visitor asks for it.
 */
export function VideoLightbox({
  video,
  className,
  children,
}: {
  video: Video;
  className?: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
  };
  const close = () => {
    dialog.current?.close();
  };

  return (
    <>
      <button type="button" className={className} onClick={show} aria-label={`Watch the film: ${video.title}`}>
        {children}
      </button>
      <dialog
        ref={dialog}
        className="video-dialog"
        aria-label={video.title}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && close()}
      >
        {open && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        )}
        <button type="button" className="btn btn--secondary video-dialog__close" onClick={close}>
          Close the film
        </button>
      </dialog>
    </>
  );
}
