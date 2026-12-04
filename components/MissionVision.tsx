"use client";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// About page: Our mission and Our vision as one slider. Two slides, each a statement in large type beside a
// photo. Switch with the two names at the top, the arrows, or by dragging.
export default function MissionVision({ slides }: { slides: { title: string; text: string; image: string }[] }) {
  const [ref, api] = useEmblaCarousel({ align: "start", duration: 32 });
  const [sel, setSel] = useState(0);
  useEffect(() => { if (!api) return; const f = () => setSel(api.selectedScrollSnap()); api.on("select", f); f(); return () => { api.off("select", f); }; }, [api]);
  return (
    <div>
      <div className="flex items-end justify-between gap-6 border-b border-white/12">
        <div role="tablist" aria-label="Mission and vision" className="flex gap-6 sm:gap-10">
          {slides.map((s, i) => (
            <button key={s.title} role="tab" aria-selected={sel === i} onClick={() => api?.scrollTo(i)}
              className={cn("relative -mb-px whitespace-nowrap pb-4 font-display text-[clamp(1.35rem,1rem+1.6vw,2.4rem)] font-semibold leading-none tracking-[-0.03em] transition-colors duration-300", sel === i ? "text-white" : "text-white/35 hover:text-white/70")}>
              {s.title}
              <span className={cn("absolute inset-x-0 bottom-0 h-0.5 origin-left bg-cyan transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]", sel === i ? "scale-x-100" : "scale-x-0")} />
            </button>
          ))}
        </div>
        <div className="mb-3 hidden shrink-0 items-center gap-2 sm:flex">
          <button onClick={() => api?.scrollPrev()} disabled={sel === 0} aria-label="Previous" className="btn-sq flex h-11 w-11 items-center justify-center bg-white/[0.07] text-white transition-colors hover:bg-white hover:text-ink disabled:opacity-30 disabled:hover:bg-white/[0.07] disabled:hover:text-white"><ArrowLeft size={17} /></button>
          <button onClick={() => api?.scrollNext()} disabled={sel === slides.length - 1} aria-label="Next" className="btn-sq flex h-11 w-11 items-center justify-center bg-white/[0.07] text-white transition-colors hover:bg-white hover:text-ink disabled:opacity-30 disabled:hover:bg-white/[0.07] disabled:hover:text-white"><ArrowRight size={17} /></button>
        </div>
      </div>

      <div ref={ref} className="mt-9 cursor-grab overflow-hidden active:cursor-grabbing lg:mt-12">
        <div className="-ml-8 flex touch-pan-y">
          {slides.map((s, i) => (
            <div key={s.title} role="tabpanel" aria-label={s.title} className="min-w-0 shrink-0 grow-0 basis-full pl-8">
              <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
                <p className={cn("max-w-[34ch] font-display text-[clamp(1.25rem,1rem+1.1vw,1.9rem)] font-medium leading-[1.32] tracking-[-0.02em] text-white/90 transition-opacity duration-500", sel === i ? "opacity-100" : "opacity-30")}>{s.text}</p>
                <div className="relative aspect-[4/3] overflow-hidden bg-ink-3 lg:aspect-[5/4]">
                  <Image src={s.image} alt="" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
