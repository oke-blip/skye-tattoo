"use client";

import { Component, ReactNode, Suspense, useRef, useState } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html, Environment } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { ChevronLeft, RefreshCw, Settings2, X } from "lucide-react";
import Image from "next/image";
import MaleBody, { PlacedTattoo, BodyClickEvent } from "./MaleBody";
import FemaleBody from "./FemaleBody";

type PortfolioCategory = {
  title: string;
  images: string[];
};

type PreviewClientProps = {
  portfolioData: PortfolioCategory[];
};

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Error in Canvas:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-[55vh] w-full items-center justify-center rounded-xl border border-neutral-800 bg-neutral-950 lg:h-full">
          <p className="max-w-xs text-center text-xs text-neutral-400">
            We couldn&apos;t load the 3D tattoo preview right now. Please check
            your internet connection and try again.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function PreviewClient({ portfolioData }: PreviewClientProps) {
  const firstImage = portfolioData?.[0]?.images?.[0] ?? null;

  const [modelType, setModelType] = useState<"male" | "female">("male");
  const [stagedTattoo, setStagedTattoo] = useState<string | null>(firstImage);
  const [placedTattoo, setPlacedTattoo] = useState<PlacedTattoo | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const handleResetView = () => {
    const controls = controlsRef.current;
    if (!controls) return;
    const { object: camera, target } = controls;
    camera.position.set(2.2, 1.2, 2.2);
    target.set(0, 0, 0);
    controls.update();
  };

  const handleBodyClick = ({ position, normal }: BodyClickEvent) => {
    if (!stagedTattoo) return;

    setPlacedTattoo((prev) => ({
      id: "single",
      imgUrl: stagedTattoo,
      position,
      normal,
      rotation: prev?.rotation ?? 0,
      scale: prev?.scale ?? 0.1,
      opacity: prev?.opacity ?? 1,
      isGrayscale: prev?.isGrayscale ?? false,
    }));
  };

  const updatePlacedTattoo = (patch: Partial<PlacedTattoo>) => {
    setPlacedTattoo((prev) => (prev ? { ...prev, ...patch } : null));
  };

  const handleSizeStep = (direction: "inc" | "dec") => {
    if (!placedTattoo) return;
    const step = 0.05;
    const nextScale =
      direction === "inc"
        ? Math.min(placedTattoo.scale + step, 2)
        : Math.max(placedTattoo.scale - step, 0.1);
    updatePlacedTattoo({ scale: nextScale });
  };

  const handleRotationChange = (value: number) => {
    updatePlacedTattoo({ rotation: value });
  };

  const handleOpacityChange = (value: number) => {
    updatePlacedTattoo({ opacity: value });
  };

  const handleToggleGrayscale = () => {
    if (!placedTattoo) return;
    updatePlacedTattoo({ isGrayscale: !placedTattoo.isGrayscale });
  };

  const handleTattooSelect = (img: string) => {
    setStagedTattoo(img);
  };

  const cmDisplay = placedTattoo ? Math.round(placedTattoo.scale * 10) : 0;

  return (
    <>
      {/* Fullscreen 3D Canvas Base */}
      <div className="fixed inset-0 z-0 bg-neutral-950">
        <CanvasErrorBoundary>
          <Canvas
            shadows
            camera={{ position: [0, 1.4, 3], fov: 45 }}
            className="h-full w-full"
          >
            <color attach="background" args={["#020617"]} />
            <Environment preset="city" />
            <ambientLight intensity={0.5} />

            <Suspense
              fallback={
                <Html center>
                  <div className="rounded-full border border-neutral-700/70 bg-neutral-900/80 px-4 py-2 text-xs text-neutral-300">
                    Loading model…
                  </div>
                </Html>
              }
            >
              {modelType === "male" ? (
                <MaleBody
                  placedTattoo={placedTattoo}
                  onBodyClick={handleBodyClick}
                />
              ) : (
                <FemaleBody
                  placedTattoo={placedTattoo}
                  onBodyClick={handleBodyClick}
                />
              )}
            </Suspense>

            <OrbitControls
              makeDefault
              ref={controlsRef}
              enablePan={true}
              screenSpacePanning={true}
              minDistance={0.1}
              maxDistance={10}
              enableDamping
              dampingFactor={0.08}
            />
          </Canvas>
        </CanvasErrorBoundary>
      </div>

      {/* Top Bar */}
      <header className="fixed top-0 inset-x-0 z-50 h-16 px-4 lg:px-8 flex items-center justify-between bg-gradient-to-b from-neutral-950/90 to-transparent">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-neutral-400 transition hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="tracking-wide">Back to Home</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-[0.65rem] font-semibold tracking-[0.35em] text-yellow-500/90">
            SKYE 3D STUDIO
          </div>

          {/* Model toggle */}
          <div className="inline-flex rounded-full border border-white/15 bg-neutral-900/70 p-1 text-[0.7rem]">
            <button
              type="button"
              onClick={() => setModelType("male")}
              className={`px-3 py-1 rounded-full transition ${
                modelType === "male"
                  ? "bg-white text-neutral-900 font-semibold"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              Male
            </button>
            <button
              type="button"
              onClick={() => setModelType("female")}
              className={`px-3 py-1 rounded-full transition ${
                modelType === "female"
                  ? "bg-white text-neutral-900 font-semibold"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              Female
            </button>
          </div>
        </div>

        <button className="inline-flex items-center gap-2 rounded-full bg-amber-500/90 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-900 shadow-[0_0_20px_rgba(251,191,36,0.45)] hover:bg-amber-400">
          <span>Book This Design</span>
        </button>
      </header>

      {/* Left Panel — Tattoo Library (Desktop) */}
      <aside className="fixed left-4 top-24 bottom-4 z-40 hidden w-72 flex-col rounded-2xl bg-neutral-900/40 p-4 backdrop-blur-xl border border-white/10 lg:flex">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
            Tattoo Flash
          </p>
        </div>
        <div className="flex-1 overflow-y-auto pr-1">
          {portfolioData.map((category) => (
            <div key={category.title} className="mb-4 last:mb-0">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3 mt-6 first:mt-0">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {category.images.map((img) => {
                  const staged = stagedTattoo === img;
                  return (
                    <button
                      key={img}
                      type="button"
                      onClick={() => handleTattooSelect(img)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        staged
                          ? "border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.3)]"
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      <Image
                        src={img}
                        alt="Tattoo flash"
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Right Panel — Adjustments (Desktop) */}
      <aside className="fixed right-4 top-24 z-40 hidden w-72 flex-col rounded-2xl bg-neutral-900/40 p-4 backdrop-blur-xl border border-white/10 lg:flex">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
          Adjustments
        </p>
        <p className="mt-1 text-[0.7rem] text-neutral-500">
          💡 Select a flash, click on the body to place ink, then refine here.
        </p>

        {placedTattoo ? (
          <div className="mt-4 space-y-5">
            {/* Size / Scale in cm */}
            <div>
              <div className="flex items-center justify-between text-[0.7rem] text-neutral-300">
                <span>Size</span>
                <span className="tabular-nums text-neutral-400">
                  {cmDisplay} cm
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSizeStep("dec")}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-600 text-neutral-200 text-xs hover:border-yellow-500/70 hover:text-white"
                >
                  -
                </button>
                <input
                  type="range"
                  min={0.1}
                  max={2}
                  step={0.05}
                  value={placedTattoo.scale}
                  onChange={(e) =>
                    updatePlacedTattoo({
                      scale: parseFloat(e.target.value),
                    })
                  }
                  className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-neutral-800 accent-yellow-500"
                />
                <button
                  type="button"
                  onClick={() => handleSizeStep("inc")}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-600 text-neutral-200 text-xs hover:border-yellow-500/70 hover:text-white"
                >
                  +
                </button>
              </div>
            </div>

            {/* Rotation */}
            <div>
              <div className="flex items-center justify-between text-[0.7rem] text-neutral-300">
                <span>Rotation</span>
                <span className="tabular-nums text-neutral-400">
                  {placedTattoo.rotation.toFixed(0)}°
                </span>
              </div>
              <input
                type="range"
                min={-180}
                max={180}
                step={1}
                value={placedTattoo.rotation}
                onChange={(e) => handleRotationChange(Number(e.target.value))}
                className="mt-2 h-1 w-full cursor-pointer appearance-none rounded-full bg-neutral-800 accent-yellow-500"
              />
            </div>

            {/* Opacity */}
            <div>
              <div className="flex items-center justify-between text-[0.7rem] text-neutral-300">
                <span>Opacity</span>
                <span className="tabular-nums text-neutral-400">
                  {(placedTattoo.opacity * 100).toFixed(0)}%
                </span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={placedTattoo.opacity}
                onChange={(e) =>
                  handleOpacityChange(parseFloat(e.target.value))
                }
                className="mt-2 h-1 w-full cursor-pointer appearance-none rounded-full bg-neutral-800 accent-yellow-500"
              />
            </div>

            {/* Grayscale toggle */}
            <div>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Tone
              </p>
              <button
                type="button"
                onClick={handleToggleGrayscale}
                className={`mt-2 inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-[0.7rem] font-medium transition ${
                  placedTattoo.isGrayscale
                    ? "border-yellow-500/80 bg-yellow-500/10 text-yellow-100"
                    : "border-neutral-600 bg-neutral-900/80 text-neutral-200 hover:border-yellow-500/80"
                }`}
              >
                {placedTattoo.isGrayscale ? "Grayscale (On)" : "Grayscale (Off)"}
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetView}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2 text-[0.7rem] font-medium text-neutral-100 transition hover:border-yellow-500/80 hover:bg-neutral-800"
            >
              <RefreshCw className="h-3.5 w-3.5 text-yellow-400" />
              <span>Reset Camera View</span>
            </button>
          </div>
        ) : (
          <p className="mt-4 text-[0.7rem] text-neutral-500">
            Select a flash and click on the body to place your tattoo.
          </p>
        )}
      </aside>

      {/* Mobile Bottom Sheet — Combined Controls */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 max-h-[60vh] overflow-y-auto overflow-x-hidden rounded-t-3xl bg-neutral-900/70 px-4 pb-6 pt-4 backdrop-blur-xl border-t border-white/10 lg:hidden transition-transform duration-300 ${
          isMobileMenuOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto max-w-md min-w-0">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-neutral-300">
              Editor
            </p>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900/80 text-neutral-300 shadow-sm transition hover:border-neutral-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Tattoo Size */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Tattoo Size
              </p>
              <p className="mt-1 text-[0.7rem] text-neutral-500">
                💡 Tap anywhere on the body to place ink, then adjust here.
              </p>
              {placedTattoo && (
                <div className="mt-3 flex items-center gap-3">
                  <input
                    type="range"
                    min={0.1}
                    max={2}
                    step={0.1}
                    value={placedTattoo.scale}
                    onChange={(e) =>
                      updatePlacedTattoo({
                        scale: parseFloat(e.target.value),
                      })
                    }
                    className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-neutral-800 accent-yellow-500"
                  />
                  <span className="w-14 text-right text-xs tabular-nums text-neutral-300">
                    {cmDisplay} cm
                  </span>
                </div>
              )}
            </div>

            {/* Rotation */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Rotation
              </p>
              {placedTattoo && (
                <div className="mt-3 flex items-center gap-3">
                  <input
                    type="range"
                    min={-180}
                    max={180}
                    step={1}
                    value={placedTattoo.rotation}
                    onChange={(e) =>
                      handleRotationChange(Number(e.target.value))
                    }
                    className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-neutral-800 accent-yellow-500"
                  />
                  <span className="w-12 text-right text-xs tabular-nums text-neutral-300">
                    {placedTattoo.rotation.toFixed(0)}°
                  </span>
                </div>
              )}
            </div>

            {/* Opacity */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Opacity
              </p>
              {placedTattoo && (
                <div className="mt-3 flex items-center gap-3">
                  <input
                    type="range"
                    min={0.1}
                    max={1}
                    step={0.1}
                    value={placedTattoo.opacity}
                    onChange={(e) =>
                      handleOpacityChange(Number(e.target.value))
                    }
                    className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-neutral-800 accent-yellow-500"
                  />
                  <span className="w-12 text-right text-xs tabular-nums text-neutral-300">
                    {(placedTattoo.opacity * 100).toFixed(0)}%
                  </span>
                </div>
              )}
            </div>

            {/* Grayscale toggle */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Tone
              </p>
              {placedTattoo && (
                <button
                  type="button"
                  onClick={handleToggleGrayscale}
                  className={`mt-2 inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-[0.7rem] font-medium transition ${
                    placedTattoo.isGrayscale
                      ? "border-yellow-500/80 bg-yellow-500/10 text-yellow-100"
                      : "border-white/10 bg-neutral-900/80 text-neutral-200 hover:border-yellow-500/80"
                  }`}
                >
                  {placedTattoo.isGrayscale
                    ? "Grayscale (On)"
                    : "Grayscale (Off)"}
                </button>
              )}
            </div>

            {/* Tattoo Design picker (mobile) — constrained grid so images stay in cell */}
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Tattoo Flash
              </p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {portfolioData.flatMap((category) =>
                  category.images.map((img) => {
                    const staged = stagedTattoo === img;
                    return (
                      <button
                        key={img}
                        type="button"
                        onClick={() => handleTattooSelect(img)}
                        className={`relative flex min-w-0 flex-col overflow-hidden rounded-xl border-2 text-left transition ${
                          staged
                            ? "border-yellow-500/80 bg-yellow-500/10 shadow-[0_0_12px_rgba(250,204,21,0.35)]"
                            : "border-white/10 bg-neutral-900/60 active:border-yellow-500/60"
                        }`}
                      >
                        <div className="relative w-full aspect-square min-h-0 overflow-hidden bg-neutral-800">
                          <Image
                            src={img}
                            alt="Tattoo flash"
                            fill
                            className="object-cover"
                            sizes="96px"
                          />
                        </div>
                      </button>
                    );
                  }),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile FAB to open controls */}
      {!isMobileMenuOpen && (
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] lg:hidden"
        >
          <Settings2 className="h-4 w-4" />
          <span>Open Editor</span>
        </button>
      )}
    </>
  );
}


