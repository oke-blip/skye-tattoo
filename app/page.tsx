import fs from "fs";
import path from "path";
import {
  Instagram,
  MapPin,
  Clock,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import Navbar from "./components/Navbar";
import ArtistImage from "./components/ArtistImage";
import PortfolioGallery from "../src/components/PortfolioGallery";

type PortfolioCategory = {
  id: string;
  title: string;
  cover: string | null;
  images: string[];
};

function formatPortfolioTitle(folderName: string): string {
  return folderName
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getPortfolioData(): PortfolioCategory[] {
  const portfolioDir = path.join(
    process.cwd(),
    "public",
    "images",
    "Tattoo Preview"
  );

  if (!fs.existsSync(portfolioDir)) {
    return [];
  }

  const entries = fs.readdirSync(portfolioDir);
  const categories: PortfolioCategory[] = [];

  for (const entry of entries) {
    const fullPath = path.join(portfolioDir, entry);
    if (!fs.statSync(fullPath).isDirectory()) continue;

    const files = fs.readdirSync(fullPath);
    const imageFiles = files
      .filter((file) => file.toLowerCase().endsWith(".png"))
      .sort();

    if (imageFiles.length === 0) continue;

    const images = imageFiles.map((file) => {
      const folderSegment = encodeURIComponent(entry);
      const fileSegment = encodeURIComponent(file);
      return `/images/Tattoo%20Preview/${folderSegment}/${fileSegment}`;
    });

    categories.push({
      id: entry,
      title: formatPortfolioTitle(entry),
      cover: images[0] ?? null,
      images,
    });
  }

  return categories;
}

const artists = [
  { id: "felix", name: "Felix", specialization: "The Master of Realism", image: "" },
  { id: "bremmen", name: "Bremmen", specialization: "Fine Line Specialist", image: "" },
  { id: "keshia", name: "Keshia", specialization: "Black & Grey Expert", image: "" },
];

export default function Home() {
  const portfolioData = getPortfolioData();

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <Navbar />

      <header className="relative border-b border-neutral-800/50 px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Your Skin, Our Masterpiece.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400 sm:text-xl">
            Premium tattoo studio in Banten. From Fine Line to Realism, we
            translate your story into permanent art with the highest hygiene
            standards.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 font-semibold text-neutral-950 transition hover:bg-neutral-100"
            >
              Explore Portfolio
              <ChevronRight className="h-4 w-4" />
            </a>
            <a
              href="/preview"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-500 px-6 py-3.5 font-semibold text-white transition hover:border-white hover:bg-neutral-800/50"
            >
              Virtual Preview
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <section
        id="portfolio"
        className="border-b border-neutral-800/50 px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Crafted with Precision.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-neutral-400">
              Explore our portfolio across styles — from delicate fine line to
              bold realism.
            </p>
          </div>
          <PortfolioGallery portfolioData={portfolioData} />
        </div>
      </section>

      <section
        id="artists"
        className="border-b border-neutral-800/50 px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The Hands Behind the Art.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-neutral-400">
              Meet our artists and book your session with your preferred style
              specialist.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {artists.map((artist) => (
              <article
                key={artist.name}
                className="group relative overflow-hidden rounded-xl border border-neutral-700/80 bg-neutral-900/80 shadow-xl transition-all duration-300 hover:border-amber-500/40 hover:shadow-amber-500/5 hover:shadow-2xl"
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-transparent via-transparent to-neutral-950/90" />
                <div className="relative">
                  <div className="aspect-[4/5] overflow-hidden bg-neutral-800/90 ring-1 ring-neutral-700/50">
                    <ArtistImage artistId={artist.id} />
                  </div>
                  <div className="relative border-t border-neutral-700/80 bg-neutral-950/60 px-5 py-4 backdrop-blur-sm">
                    <div className="mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-amber-500/80" />
                      <span className="text-xs font-medium uppercase tracking-wider text-amber-400/90">
                        Artist
                      </span>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-white">
                      {artist.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-neutral-400">
                      {artist.specialization}
                    </p>
                    <a
                      href={`/artists/${artist.id}`}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-600 bg-neutral-800/50 py-3 text-sm font-medium text-white transition hover:border-amber-500/50 hover:bg-amber-500/10"
                    >
                      View Profile & Stats
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="border-b border-neutral-800/50 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-neutral-400">
            Hygiene, aftercare, and booking — we&apos;ve got you covered. Reach
            out if you have more questions.
          </p>
        </div>
      </section>

      <footer className="border-t border-neutral-800/80 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="font-bold tracking-widest text-white">
                SKYE TATTOO STUDIO
              </p>
              <div className="mt-3 flex flex-col gap-1 text-sm text-neutral-400">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0" />
                  Banten, Indonesia
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0" />
                  Mon – Sat 10:00 – 20:00
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-600 text-neutral-400 transition hover:border-amber-500/50 hover:text-amber-400"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          <p className="mt-8 text-center text-xs text-neutral-500">
            © {new Date().getFullYear()} Skye Tattoo Studio. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
