"use client";
import { useCallback, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { byId, type Vid } from "@/content/videos";
import { VideoCard } from "@/components/home/VideoCarousel";
import VideoPlayerModal from "@/components/VideoPlayerModal";

// A row of performance videos lined up with the page. Hover plays the silent preview; click opens the full
// video with sound. The arrows move the row one card at a time.
export default function LandingVideos({ slugs }: { slugs: string[] }) {
  const [open, setOpen] = useState<Vid | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const row = useRef<HTMLDivElement>(null);
  const move = (dir: number) => { const el = row.current; if (!el) return; const card = el.querySelector<HTMLElement>("[data-card]"); el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 16), behavior: "smooth" }); };
  const list = slugs.map(byId).filter(Boolean);
  return (
    <>
      <div ref={row} className="mt-10 flex gap-4 overflow-x-auto hide-scrollbar px-4 pb-2 md:px-8 xl:px-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]">
        {list.map((v) => <VideoCard key={v.slug} v={v} onOpen={() => setOpen(v)} />)}
      </div>
      <div className="mt-8 flex justify-center gap-3">
        <button onClick={() => move(-1)} aria-label="Previous videos" className="flex h-12 w-12 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"><ArrowLeft size={18} /></button>
        <button onClick={() => move(1)} aria-label="More videos" className="flex h-12 w-12 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"><ArrowRight size={18} /></button>
      </div>
      <VideoPlayerModal video={open} onClose={close} />
    </>
  );
}
