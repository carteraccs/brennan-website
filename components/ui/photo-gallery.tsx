"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const CDN = "https://cdn.brennangoons.uk";
const MANIFEST = CDN + "/photos.json";
type Photo = { src: string; alt: string; width?: number; height?: number };

function parsePhotos(input: unknown): Photo[] {
  const entries = Array.isArray(input) ? input : (input as { photos?: unknown } | null)?.photos;
  if (!Array.isArray(entries)) throw new Error("Invalid photo index");
  const photos: Photo[] = [];
  const seen = new Set<string>();
  for (const entry of entries) {
    const item = typeof entry === "string" ? { src: entry } : entry;
    if (!item || typeof item.src !== "string") continue;
    try {
      const url = new URL(item.src, CDN + "/");
      if (url.origin !== CDN || url.username || url.password || seen.has(url.href)) continue;
      if (!/\.(jpe?g|png|webp|avif|gif)$/i.test(url.pathname)) continue;
      seen.add(url.href);
      const dimension = (v: unknown) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : undefined;
      photos.push({ src: url.href, alt: typeof item.alt === "string" ? item.alt : "", width: dimension(item.width), height: dimension(item.height) });
    } catch { /* Ignore malformed URLs. */ }
  }
  return photos;
}

function GalleryImage({ photo, eager = false }: { photo: Photo; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="flex min-h-48 items-center justify-center bg-[#1b1b1b] text-sm text-[#b0b0b0]">Photo unavailable</div>;
  return <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
    loading={eager ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer"
    onError={() => setFailed(true)} className="block h-auto w-full" />;
}

export default function PhotoGallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [retry, setRetry] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    fetch(MANIFEST, { signal: controller.signal, cache: "no-cache", credentials: "omit" })
      .then((response) => {
        if (!response.ok) throw new Error("Photo index unavailable");
        return response.json();
      })
      .then((data) => { setPhotos(parsePhotos(data)); setStatus("ready"); })
      .catch(() => { if (!controller.signal.aborted) setStatus("error"); });
    return () => controller.abort();
  }, [retry]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (active !== null && !el.open) el.showModal();
    if (active === null && el.open) el.close();
  }, [active]);

  useEffect(() => {
    if (active === null) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") setActive(i => i === null ? null : Math.max(0, i - 1));
      if (event.key === "ArrowRight") setActive(i => i === null ? null : Math.min(photos.length - 1, i + 1));
    }
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = old; window.removeEventListener("keydown", onKey); };
  }, [active, photos.length]);

  return (
    <main className="mx-auto min-h-svh max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12">
      <header className="flex items-end justify-between gap-4 border-b border-white/10 py-8 sm:py-12">
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">Gallery</h1>
        <span className="text-sm tabular-nums text-[#a3a3a3]" aria-live="polite">{status === "ready" ? photos.length + (photos.length === 1 ? " photo" : " photos") : ""}</span>
      </header>
      {status === "loading" && <p role="status" className="py-16 text-sm text-[#a3a3a3]">Loading photos…</p>}
      {status === "error" && <div className="py-16 text-sm text-[#b0b0b0]" role="alert"><p>Photos couldn't be loaded.</p><button className="mt-4 rounded-md border border-white/20 px-4 py-2 text-white focus-visible:outline-2" onClick={() => setRetry(n => n + 1)}>Try again</button></div>}
      {status === "ready" && photos.length === 0 && <p className="py-16 text-sm text-[#a3a3a3]">No photos yet.</p>}
      <div className="columns-1 gap-4 pt-6 sm:columns-2 lg:columns-3 sm:gap-6">
        {photos.map((photo, index) => (
          <figure key={photo.src} className="mb-4 break-inside-avoid sm:mb-6">
            <button type="button" aria-label={photo.alt ? "Open " + photo.alt : "Open photo " + (index + 1)}
              className="block w-full cursor-zoom-in overflow-hidden rounded-sm bg-[#1b1b1b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              onClick={event => { trigger.current = event.currentTarget; setActive(index); }}>
              <GalleryImage photo={photo} eager={index < 3} />
            </button>
            {photo.alt && <figcaption className="pt-2 text-sm leading-5 text-[#a3a3a3]">{photo.alt}</figcaption>}
          </figure>
        ))}
      </div>
      <dialog ref={dialog} aria-label="Photo viewer" onClose={() => { setActive(null); trigger.current?.focus(); }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-[#0b0b0b] text-white backdrop:bg-black">
        {active !== null && photos[active] && <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <span className="text-sm tabular-nums text-[#b0b0b0]">{active + 1} / {photos.length}</span>
            <button autoFocus aria-label="Close viewer" className="rounded-md p-3 hover:bg-white/10 focus-visible:outline-2" onClick={() => dialog.current?.close()}><X size={22} /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-12 sm:px-20">
            <img key={photos[active].src} src={photos[active].src} alt={photos[active].alt} referrerPolicy="no-referrer" className="max-h-full max-w-full object-contain" />
            <button disabled={active === 0} aria-label="Previous photo" onClick={() => setActive(i => Math.max(0, (i ?? 0) - 1))} className="absolute left-2 rounded-md bg-black/60 p-3 hover:bg-white/10 disabled:opacity-25 sm:left-5"><ArrowLeft size={20} /></button>
            <button disabled={active === photos.length - 1} aria-label="Next photo" onClick={() => setActive(i => Math.min(photos.length - 1, (i ?? 0) + 1))} className="absolute right-2 rounded-md bg-black/60 p-3 hover:bg-white/10 disabled:opacity-25 sm:right-5"><ArrowRight size={20} /></button>
          </div>
          <p className="min-h-12 px-6 py-4 text-center text-sm text-[#b0b0b0]">{photos[active].alt}</p>
        </div>}
      </dialog>
    </main>
  );
}
