"use client";

import { useState } from "react";
import { User } from "lucide-react";

export default function ArtistImage({ artistId }: { artistId: string }) {
  const [failed, setFailed] = useState(false);
  const src = `/images/${artistId}.png`;

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-neutral-800/90 ring-1 ring-neutral-700/50">
        <User className="h-16 w-16 text-neutral-600" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className="h-full w-full object-cover ring-1 ring-neutral-700/50"
      onError={() => setFailed(true)}
    />
  );
}
