import Link from "next/link";
import type { ComponentType } from "react";
import {
  ChevronLeft,
  Target,
  Zap,
  Shield,
  Sparkles,
  Brush,
  PenTool,
  Heart,
  Swords,
  Layers,
  Droplets,
  BookOpen,
  Brain,
  GripVertical,
} from "lucide-react";
import HeroVideo from "../../components/HeroVideo";
import PortfolioImage from "../../components/PortfolioImage";

type StatKey = "precision" | "speed" | "painMitigation" | "detail";

type IconComponent = ComponentType<{ className?: string }>;

interface Ability {
  id: string;
  name: string;
  description: string;
  icon: IconComponent;
}

interface ArtistData {
  id: string;
  name: string;
  price: string;
  role: string;
  primaryAttribute: "Strength" | "Agility" | "Intelligence";
  heroIntro: string;
  stats: Record<StatKey, number | "MAX">;
  abilities: Ability[];
  lore: string;
}

const ATTRIBUTE_ICONS: Record<string, IconComponent> = {
  Agility: Zap,
  Intelligence: Brain,
  Strength: GripVertical,
};

const ARTISTS: ArtistData[] = [
  {
    id: "felix",
    name: "Felix",
    price: "Rp 1.200.000",
    role: "The Master of Realism",
    primaryAttribute: "Agility",
    heroIntro:
      "Where skin meets photorealism. Felix brings every detail to life—so real, you’ll forget it’s ink.",
    stats: {
      precision: 99,
      speed: 85,
      painMitigation: 90,
      detail: "MAX",
    },
    abilities: [
      {
        id: "micro-realism",
        name: "Micro-Realism",
        description: "Hyper-realistic details that blur the line between skin and art.",
        icon: Brush,
      },
      {
        id: "whip-shading",
        name: "Whip Shading",
        description: "Flawless gradients and seamless tonal transitions.",
        icon: Layers,
      },
      {
        id: "gentle-touch",
        name: "The Gentle Touch",
        description: "Minimal pain through technique and precision.",
        icon: Heart,
      },
    ],
    lore: "From the streets of Banten to the global stage, Felix honed his craft under masters of photorealism. Every pore, every shadow—his needle captures what the eye believes is real. Clients speak of sessions that feel like meditation, and results that defy the boundary between tattoo and photograph.",
  },
  {
    id: "bremmen",
    name: "Bremmen",
    price: "Rp 800.000",
    role: "Fine Line Specialist",
    primaryAttribute: "Intelligence",
    heroIntro:
      "Less is more. One needle, infinite clarity—Bremmen turns restraint into lasting art.",
    stats: {
      precision: 95,
      speed: 90,
      painMitigation: 80,
      detail: 85,
    },
    abilities: [
      {
        id: "one-needle",
        name: "One-Needle Magic",
        description: "Ultra-thin lines that hold clarity for a lifetime.",
        icon: PenTool,
      },
      {
        id: "minimalist-eye",
        name: "Minimalist Eye",
        description: "Clean composition and negative space as art.",
        icon: Sparkles,
      },
    ],
    lore: "Bremmen believes that restraint is power. Where others add, he subtracts—until only the essential remains. His fine-line work has drawn clients from across the archipelago, each seeking that rare blend of delicacy and durability. A single needle, infinite possibility.",
  },
  {
    id: "keshia",
    name: "Keshia",
    price: "Rp 800.000",
    role: "Black & Grey Expert",
    primaryAttribute: "Strength",
    heroIntro:
      "Bold contrast, timeless depth. Keshia rules in black and grey—classic, unapologetic, forever.",
    stats: {
      precision: 90,
      speed: 80,
      painMitigation: 85,
      detail: 95,
    },
    abilities: [
      {
        id: "heavy-contrast",
        name: "Heavy Contrast",
        description: "Deep blacks that pop and hold for decades.",
        icon: Swords,
      },
      {
        id: "smooth-wash",
        name: "Smooth Wash",
        description: "Soft grey transitions and buttery gradients.",
        icon: Droplets,
      },
    ],
    lore: "Keshia learned black and grey in the tradition of the old school—where contrast is king and every grey has its place. Her work carries weight: bold, timeless, and unapologetically classic. In a world of color, she proves that monochrome still rules.",
  },
];

const STAT_LABELS: Record<StatKey, { label: string; icon: IconComponent }> = {
  precision: { label: "Precision", icon: Target },
  speed: { label: "Speed", icon: Zap },
  painMitigation: { label: "Pain Mitigation", icon: Shield },
  detail: { label: "Detail", icon: Sparkles },
};

function StatBar({
  value,
  label,
  Icon,
}: {
  value: number | "MAX";
  label: string;
  Icon: IconComponent;
}) {
  const num = value === "MAX" ? 100 : value;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-sm font-medium text-neutral-300">
          <Icon className="h-4 w-4 text-amber-500/80" />
          {label}
        </span>
        <span className="text-sm tabular-nums text-white">
          {value === "MAX" ? "MAX" : `${value}/100`}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-neutral-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-600 to-amber-400 transition-all duration-700"
          style={{ width: `${num}%` }}
        />
      </div>
    </div>
  );
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const artist = ARTISTS.find((a) => a.id === id);

  if (!artist) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-4 text-neutral-100">
        <h1 className="text-2xl font-bold text-white">Artist not found</h1>
        <p className="mt-2 text-neutral-400">The artist you’re looking for doesn’t exist.</p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 text-amber-400 hover:text-amber-300"
        >
          <ChevronLeft className="h-4 w-4" /> Back to artists
        </Link>
      </div>
    );
  }

  const AttributeIcon = ATTRIBUTE_ICONS[artist.primaryAttribute] ?? Sparkles;

  return (
    <div className="bg-[#0a0a0a] text-neutral-100">
      {/* Hero — Fullscreen video + Dota 2–style layout */}
      <header className="relative min-h-screen w-full overflow-hidden">
        {/* Video background: prefer public/videos/{artistId}-bg.mp4, else fallback */}
        <HeroVideo artistId={artist.id} />

        {/* Left-to-right gradient overlay (dark left for text, reveal video on right) */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-neutral-950 via-neutral-950/70 to-transparent"
          aria-hidden
        />
        {/* Bottom gradient (blend into content below) */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-neutral-950 to-transparent"
          aria-hidden
        />

        {/* Back link — above content, clickable */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 px-6 pt-8 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="pointer-events-auto inline-flex items-center gap-2 text-sm font-medium text-neutral-400 transition hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" /> All artists
          </Link>
        </div>

        {/* Left-aligned hero content (middle-bottom of viewport) */}
        <div className="relative z-10 flex min-h-screen flex-col justify-end px-6 pb-24 pt-20 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            {/* Primary attribute badge with icon */}
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                <AttributeIcon className="h-4 w-4 text-amber-400" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500/90">
                {artist.primaryAttribute}
              </span>
            </div>

            {/* Artist name — massive, bold, uppercase */}
            <h1
              className="font-black uppercase tracking-tight text-white text-7xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] md:text-8xl lg:text-9xl"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.4)" }}
            >
              {artist.name}
            </h1>

            {/* Role & price — cinematic typography */}
            <p className="mt-4 text-xl font-medium text-neutral-300 sm:text-2xl">
              {artist.role}
            </p>
            <p className="mt-2 inline-block rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-lg font-semibold text-amber-400">
              Base price: {artist.price}
            </p>

            {/* Short cinematic intro */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
              {artist.heroIntro}
            </p>
          </div>
        </div>
      </header>

      {/* Rest of page — dark background, flows below hero */}
      <div className="bg-neutral-950">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Attributes & Stats */}
          <section className="border-b border-neutral-800/80 py-12">
          <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-white">
            Attributes & Stats
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {(Object.keys(STAT_LABELS) as StatKey[]).map((key) => (
              <StatBar
                key={key}
                value={artist.stats[key]}
                label={STAT_LABELS[key].label}
                Icon={STAT_LABELS[key].icon}
              />
            ))}
          </div>
          </section>

          {/* Abilities — Signature Styles */}
          <section className="border-b border-neutral-800/80 py-12">
          <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-white">
            Abilities
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {artist.abilities.map((ability) => {
              const Icon = ability.icon;
              return (
                <div
                  key={ability.id}
                  className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-5 transition hover:border-amber-500/30 hover:bg-neutral-900/80"
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10">
                    <Icon className="h-6 w-6 text-amber-400" />
                  </div>
                  <h3 className="font-semibold text-white">{ability.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {ability.description}
                  </p>
                </div>
              );
            })}
          </div>
          </section>

          {/* Lore */}
          <section className="border-b border-neutral-800/80 py-12">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold uppercase tracking-wide text-white">
            <BookOpen className="h-6 w-6 text-amber-500/80" />
            Lore
          </h2>
          <p className="max-w-3xl text-lg leading-relaxed text-neutral-300 italic">
            {artist.lore}
          </p>
          </section>

          {/* Portfolio — Recent Masterpieces */}
          <section className="border-b border-neutral-800/80 py-12">
          <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-white">
            Recent Masterpieces
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <PortfolioImage key={i} index={i} />
            ))}
          </div>
          </section>
        </div>
      </div>

      {/* CTA */}
      <div className="border-t border-neutral-800/80 bg-neutral-950 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl justify-center">
          <Link
            href="/#booking"
            className="inline-flex items-center justify-center rounded-xl bg-amber-500/20 px-8 py-4 font-bold uppercase tracking-wider text-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.15)] transition hover:bg-amber-500/30 hover:shadow-[0_0_40px_rgba(245,158,11,0.25)] hover:text-amber-300"
          >
            Book {artist.name} Now
          </Link>
        </div>
      </div>
    </div>
  );
}
