"use client";

import { useRef, useState, useEffect } from "react";

const FALLBACK_VIDEO =
  "https://cdn.pixabay.com/video/2020/05/26/40248-425126130_large.mp4";

export default function HeroVideo({ artistId }: { artistId: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState(`/videos/${artistId}-bg.mp4`);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleError = () => setSrc(FALLBACK_VIDEO);
    video.addEventListener("error", handleError);
    return () => video.removeEventListener("error", handleError);
  }, [artistId]);

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 -z-20 h-full w-full object-cover"
      autoPlay
      loop
      muted
      playsInline
      aria-hidden
      src={src}
    />
  );
}
