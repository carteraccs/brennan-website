"use client";

import dynamic from "next/dynamic";

const MeshGradient = dynamic(
  () => import("@paper-design/shaders-react").then((module) => module.MeshGradient),
  { ssr: false },
);

const colors = ["hsl(216, 90%, 27%)", "hsl(243, 68%, 36%)", "hsl(205, 91%, 64%)", "hsl(211, 61%, 57%)"];

export default function Waitlist() {
  return (
    <div className="relative isolate min-h-svh overflow-hidden">
      <div className="shader-fallback fixed inset-0 -z-20" aria-hidden="true">
        <div className="animated-shader absolute inset-0">
          <MeshGradient
            style={{ height: "100%", width: "100%" }}
            distortion={0.8}
            swirl={0.1}
            offsetX={0}
            offsetY={0}
            scale={1}
            rotation={0}
            speed={1}
            colors={colors}
          />
        </div>
      </div>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-black/30" aria-hidden="true" />
      <main className="flex min-h-svh items-center justify-center px-6 py-20 text-center">
        <div className="mx-auto w-full max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] text-white/90 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-white motion-safe:animate-pulse" aria-hidden="true" />
            IN DEVELOPMENT
          </div>
          <h1 className="mt-6 text-5xl font-semibold tracking-[-0.065em] text-white drop-shadow-lg sm:text-7xl md:text-8xl">Coming soon.</h1>
          <p className="mt-5 text-sm leading-relaxed text-white/80 sm:text-base">Something new is in the works.<br />Stay tuned.</p>
        </div>
      </main>
      <footer className="absolute inset-x-0 bottom-6 text-center text-[10px] tracking-[0.22em] text-white/70">2027 · STAY CURIOUS</footer>
    </div>
  );
}
