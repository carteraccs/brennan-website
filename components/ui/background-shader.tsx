// Design refinement follows Unslop by Damir Sokolovsky (@heydamir), CC BY 4.0.
"use client";

import dynamic from "next/dynamic";

const MeshGradient = dynamic(
  () => import("@paper-design/shaders-react").then((module) => module.MeshGradient),
  { ssr: false },
);

const colors = ["#121e3d", "#243b70", "#406c9e", "#8cb9dc"];

export default function Waitlist() {
  return (
    <main className="mx-auto grid min-h-svh max-w-[1600px] grid-rows-[1fr_auto] gap-6 p-6 sm:p-8 lg:grid-cols-[5fr_6fr] lg:grid-rows-[1fr]">
      <section className="flex min-h-[320px] flex-col justify-between gap-12 py-4 sm:py-8 lg:px-12">
        <div className="flex items-center gap-3 text-sm text-[#a7b0be]">
          <span className="size-2 rounded-full bg-[#8cb9dc]" aria-hidden="true" />
          In development
        </div>
        <div className="max-w-lg">
          <h1 className="text-[clamp(3rem,7vw,6rem)] leading-[1.02] font-medium tracking-[-0.055em] text-[#f4f5f7]">Coming soon</h1>
          <p className="mt-6 max-w-sm text-base leading-7 text-[#a7b0be]">The site is currently under construction.</p>
        </div>
        <footer className="text-sm tabular-nums text-[#939eaf]">2027</footer>
      </section>
      <div className="shader-fallback relative min-h-64 overflow-hidden rounded-2xl border border-white/10 lg:min-h-0" aria-hidden="true">
        <div className="animated-shader absolute inset-0">
          <MeshGradient
            style={{ height: "100%", width: "100%" }}
            distortion={0.65}
            swirl={0.1}
            offsetX={0}
            offsetY={0}
            scale={1}
            rotation={0}
            speed={0}
            colors={colors}
          />
        </div>
      </div>
    </main>
  );
}
