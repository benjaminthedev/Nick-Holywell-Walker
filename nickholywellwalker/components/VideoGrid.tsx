"use client";

import { useEffect, useRef, useState } from "react";
import VideoThumb from "@/components/VideoThumb";
import {
  VideoItem,
  captionLines,
  vimeoEmbedUrl,
  vimeoPageUrl,
} from "@/lib/videos";

type Props = {
  videos: VideoItem[];
};

export default function VideoGrid({ videos }: Props) {
  const [active, setActive] = useState<VideoItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastFocusRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (active) {
      if (!dialog.open) dialog.showModal();
      return;
    }

    if (dialog.open) dialog.close();
  }, [active]);

  function openVideo(video: VideoItem, button: HTMLButtonElement) {
    lastFocusRef.current = button;
    setActive(video);
  }

  function closePlayer() {
    setActive(null);
    lastFocusRef.current?.focus();
  }

  return (
    <>
      <ul className="mx-auto grid w-full max-w-[820px] grid-cols-[repeat(auto-fill,258px)] justify-center gap-4">
        {videos.map((video) => {
          const lines = captionLines(video);

          return (
            <li key={`${video.vimeoId}-${video.hash}`}>
              <button
                type="button"
                aria-label={`Play ${lines.join(", ")}`}
                onClick={(event) => openVideo(video, event.currentTarget)}
                className="group relative block h-[146px] w-[258px] overflow-hidden bg-[#d6d6d6] text-left outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <VideoThumb video={video} />

                <span className="absolute inset-x-0 bottom-0 bg-black/60 px-2 py-1.5 font-[Helvetica_Neue,Helvetica,Arial,sans-serif] text-[12.5px] leading-[1.35] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
                  {lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Video player"
        className="m-auto w-[min(960px,92vw)] max-w-none border-0 bg-transparent p-0 text-white backdrop:bg-black/85 open:flex open:flex-col"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePlayer();
        }}
      >
        {active ? (
          <>
            <div className="relative aspect-video bg-black">
              <iframe
                title={active.title}
                src={vimeoEmbedUrl(active)}
                allow="autoplay; fullscreen; picture-in-picture"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <p className="mt-3 text-center font-[Helvetica_Neue,Helvetica,Arial,sans-serif] text-sm leading-snug text-[#ddd]">
              <span>{captionLines(active).join(" · ")}</span>
              <br />
              <a
                href={vimeoPageUrl(active)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ddd] underline-offset-2 hover:underline"
              >
                Watch on Vimeo
              </a>
            </p>
            <button
              type="button"
              onClick={closePlayer}
              className="mx-auto mt-2 block px-4 py-2.5 text-[15px] text-white outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              Close
            </button>
          </>
        ) : null}
      </dialog>
    </>
  );
}
