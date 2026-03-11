"use client";

import { useState } from "react";

export default function PortfolioImage({ index }: { index: number }) {
  const [failed, setFailed] = useState(false);
  const src = `/portfolio/${index}.jpg`;

  if (failed) {
    return (
      <div className="aspect-square rounded-xl bg-neutral-800 ring-1 ring-neutral-700/50" />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className="aspect-square rounded-xl object-cover ring-1 ring-neutral-700/50"
      onError={() => setFailed(true)}
    />
  );
}
