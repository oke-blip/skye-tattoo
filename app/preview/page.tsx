"use client";

import { Component, ReactNode, Suspense, useRef, useState } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html, Environment, Center } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { ChevronLeft, RefreshCw, Settings2, X } from "lucide-react";
import { Model as BadanModel } from "../../Badan";

class CanvasErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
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
            We couldn&apos;t load the 3D tattoo preview right now. Please check your
            internet connection and try again.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

function CanvasScene({
  tattooUrl,
  scale,
}: {
  tattooUrl: string;
  scale: number;
}) {
  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <Suspense
        fallback={
          <Html center>
            <div className="rounded-full border border-neutral-700/70 bg-neutral-900/80 px-4 py-2 text-xs text-neutral-300">
              Loading tattoo preview…
            </div>
          </Html>
        }
      >
        <Center>
          <BadanModel tattooUrl={tattooUrl} decalScale={[scale, scale, scale]} />
        </Center>
      </Suspense>
    </>
  );
}

export default function PreviewPage() {
  const [selectedTattoo, setSelectedTattoo] = useState<string>(
    "/images/Tattoos/Tribalsleevetemporarytattoo.png",
  );
  const [scale, setScale] = useState<number>(0.5);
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

  return (
    <main className="flex h-screen w-full bg-neutral-950 overflow-hidden relative text-neutral-100">
      {/* Top Nav / Branding */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-gradient-to-b from-neutral-950/90 to-transparent px-4 py-4 lg:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-neutral-400 transition hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="tracking-wide">Back to Home</span>
        </Link>
        <div className="text-xs font-semibold tracking-[0.35em] text-yellow-500/90">
          SKYE TATTOO
        </div>
        <div className="w-8" />
      </header>

      {/* Left: 3D Canvas */}
      <div className="w-full h-full lg:w-[60%] relative">
        {/* Radial glow background */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(250,204,21,0.18),transparent_60%)] opacity-70" />

        <CanvasErrorBoundary>
          <Canvas
            shadows
            camera={{ position: [0, 1.4, 3], fov: 45 }}
            className="h-full w-full"
          >
            <color attach="background" args={["#020617"]} />
            <CanvasScene tattooUrl={selectedTattoo} scale={scale} />
            <OrbitControls
              makeDefault
              ref={controlsRef}
              enablePan={false}
              minDistance={1.4}
              maxDistance={4}
              enableDamping
              dampingFactor={0.08}
            />
          </Canvas>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-transparent" />
        </CanvasErrorBoundary>
      </div>

      {/* Right: Controls / Panel */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 flex flex-col bg-neutral-900 border-t border-white/10 transition-transform duration-300 max-h-[85vh] lg:static lg:translate-y-0 lg:w-[40%] lg:h-full lg:max-h-full lg:border-t-0 lg:border-l ${
          isMobileMenuOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="relative mx-auto flex h-full w-full max-w-xl flex-col overflow-y-auto px-4 pt-6 pb-10 lg:px-12 lg:pt-28 lg:pb-10">
          {/* Mobile close button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900/80 text-neutral-300 shadow-sm transition hover:border-neutral-500 hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="mt-4 rounded-3xl border border-white/5 bg-neutral-900/60 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.75)] backdrop-blur-md lg:mt-0 lg:p-10">
            <div className="mb-6">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-yellow-500/80">
                Virtual Preview Suite
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Virtual Try-On
              </h1>
              <p className="mt-2 text-sm text-neutral-400">
                Place and size your tattoo on a realistic 3D body before it ever touches
                skin. Click directly on the body to move the design in real time.
              </p>
            </div>

            <div className="space-y-8">
              {/* Tattoo Size */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  Tattoo Size
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  💡 Click anywhere on the 3D body to place the tattoo, then fine-tune the
                  scale here.
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <input
                    type="range"
                    min={0.1}
                    max={2}
                    step={0.1}
                    value={scale}
                    onChange={(e) => setScale(parseFloat(e.target.value))}
                    className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-neutral-800 accent-yellow-500"
                  />
                  <span className="w-12 text-right text-xs tabular-nums text-neutral-300">
                    {scale.toFixed(1)}x
                  </span>
                </div>
              </div>

              {/* Tattoo Design */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  Tattoo Design
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      label: "Tribal Sleeve",
                      url: "/images/Tattoos/Tribalsleevetemporarytattoo.png",
                      description: "High-contrast blackwork sleeve",
                    },
                  ].map((tattoo) => {
                    const active = selectedTattoo === tattoo.url;
                    return (
                      <button
                        key={tattoo.label}
                        type="button"
                        onClick={() => setSelectedTattoo(tattoo.url)}
                        className={`group flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-left text-xs transition ${
                          active
                            ? "border-yellow-500/80 bg-yellow-500/10 shadow-[0_0_25px_rgba(250,204,21,0.35)]"
                            : "border-white/8 bg-neutral-900/60 hover:border-yellow-500/60 hover:bg-neutral-900"
                        }`}
                      >
                        <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-neutral-800">
                          <img
                            src={tattoo.url}
                            alt={tattoo.label}
                            className="h-full w-full object-cover opacity-90 transition group-hover:scale-105 group-hover:opacity-100"
                          />
                        </div>
                        <div className="flex-1 space-y-0.5">
                          <p
                            className={`text-[0.78rem] font-medium ${
                              active ? "text-yellow-100" : "text-neutral-100"
                            }`}
                          >
                            {tattoo.label}
                          </p>
                          <p className="text-[0.68rem] text-neutral-500">
                            {tattoo.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions / Helper */}
              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={handleResetView}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2 text-xs font-medium text-neutral-100 transition hover:border-yellow-500/80 hover:bg-neutral-800"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-yellow-400" />
                  <span>Reset Camera View</span>
                </button>
                <p className="text-[0.65rem] text-neutral-500">
                  Rotate &amp; zoom with your mouse or touch.
                </p>
              </div>
            </div>
          </div>

          {/* Watermark / Footer */}
          <div className="mt-2 flex items-center justify-between px-4 pb-3 text-[0.65rem] text-neutral-600 lg:px-12">
            <span>© Skye Tattoo Studio</span>
            <span className="hidden sm:inline text-neutral-700">
              Crafted for immersive consultation previews.
            </span>
          </div>
        </div>
      </div>

      {/* Mobile FAB to open controls */}
      {!isMobileMenuOpen && (
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          className="fixed bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] lg:hidden"
        >
          <Settings2 className="h-4 w-4" />
          <span>Adjust Tattoo</span>
        </button>
      )}
    </main>
  );
}
