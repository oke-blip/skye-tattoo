"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

type PortfolioCategory = {
  id: string;
  title: string;
  cover: string | null;
  images: string[];
};

type PortfolioGalleryProps = {
  portfolioData: PortfolioCategory[];
};

export default function PortfolioGallery({
  portfolioData,
}: PortfolioGalleryProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory | null>(null);

  if (!portfolioData || portfolioData.length === 0) {
    return (
      <p className="mt-8 text-center text-sm text-neutral-500">
        Portfolio is being curated. Check back soon.
      </p>
    );
  }

  return (
    <>
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {portfolioData.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-neutral-800 ring-1 ring-neutral-700/50 transition hover:ring-amber-500/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            {category.cover && (
              <Image
                src={category.cover}
                alt={category.title}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 33vw"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <span className="text-sm font-semibold text-white drop-shadow-md">
                {category.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedCategory && (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <header className="flex shrink-0 items-center justify-between border-b border-neutral-800 px-4 py-4 sm:px-6">
            <h2
              id="lightbox-title"
              className="text-lg font-semibold text-white sm:text-xl"
            >
              {selectedCategory.title}
            </h2>
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-600 text-neutral-300 transition hover:border-amber-500/50 hover:bg-neutral-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" />
            </button>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {selectedCategory.images.map((src, index) => (
                <div
                  key={`${selectedCategory.id}-${index}`}
                  className="relative aspect-[3/4] overflow-hidden rounded-xl bg-neutral-800"
                >
                  <Image
                    src={src}
                    alt={`${selectedCategory.title} ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

