"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { VideoItem, localThumbPath, vimeoPageUrl } from "@/lib/videos";

type Props = {
  video: VideoItem;
};

export default function VideoThumb({ video }: Props) {
  const local = localThumbPath(video.image);
  const [src, setSrc] = useState<string | null>(local ?? null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (local || src) return;

    let cancelled = false;
    const pageUrl = encodeURIComponent(vimeoPageUrl(video));

    fetch(`https://vimeo.com/api/oembed.json?width=640&url=${pageUrl}`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => {
        if (!cancelled && data.thumbnail_url) setSrc(data.thumbnail_url);
      })
      .catch(() => {
        if (!cancelled) setSrc(`https://vumbnail.com/${video.vimeoId}.jpg`);
      });

    return () => {
      cancelled = true;
    };
  }, [local, src, video]);

  if (!src || failed) {
    return (
      <span className="absolute inset-0 grid place-items-center px-3 text-center text-sm text-[#555]">
        {video.title}
      </span>
    );
  }

  if (src.startsWith("/")) {
    return (
      <Image
        src={src}
        alt=""
        fill
        sizes="258px"
        className="object-cover"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className="absolute inset-0 h-full w-full object-cover"
      onError={() => setFailed(true)}
    />
  );
}
