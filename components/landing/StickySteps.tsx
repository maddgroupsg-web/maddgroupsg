"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Points told one at a time as the page scrolls: a photo stays pinned while the points pass beside it (on a
// phone, under it). The point nearest the middle of the screen is lit, the others are dimmed, and the photo
// changes to that point's own.
export default function StickySteps({ items, images, numbered }: { items: { title: string; copy: string }[]; images: string[]; numbered?: boolean }) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = list.current; if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      // the line a point has to cross to become the current one: lower on a phone, where the photo sits on top
      const line = window.innerHeight * (window.innerWidth < 1024 ? 0.72 : 0.56);
      let cur = 0;
      [...el.children].forEach((li, i) => { if (li.getBoundingClientRect().top <= line) cur = i; });
      setOn(cur);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="mt-8 grid gap-x-16 lg:mt-12 lg:grid-cols-2 xl:gap-x-24">
      <div className="sticky top-16 z-10 -mx-4 bg-inherit pb-4 sm:-mx-0 lg:static lg:pb-0">
        <div className="relative aspect-[16/10] overflow-hidden bg-ink-3 lg:sticky lg:top-[calc(50vh-min(35vh,310px)+2rem)] lg:aspect-auto lg:h-[min(70vh,620px)]">
          {items.map((p, i) => (
            <Image key={p.title} src={images[i % images.length]} alt="" fill sizes="(max-width: 1024px) 100vw, 46vw" priority={false}
              className={cn("object-cover transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(.2,.6,.2,1)]", i === on ? "scale-100 opacity-100" : "scale-[1.04] opacity-0")} />
          ))}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/80 to-transparent p-4 pt-10 lg:p-5 lg:pt-12">
            <div className="font-display text-[13px] font-semibold tracking-[0.04em] text-white/90">{String(on + 1).padStart(2, "0")} <span className="text-white/45">/ {String(items.length).padStart(2, "0")}</span></div>
            <div className="flex gap-1.5" aria-hidden>{items.map((p, i) => <i key={p.title} className={cn("block h-[3px] transition-all duration-500", i === on ? "w-7 bg-accent" : "w-3 bg-white/35")} />)}</div>
          </div>
        </div>
      </div>
      <ol ref={list}>
        {items.map((p, i) => (
          <li key={p.title} className={cn("border-t border-white/12 pb-[clamp(2.2rem,7vh,4rem)] pt-7 transition-opacity duration-500 lg:pt-9 lg:last:pb-[calc(6rem+min(35vh,310px))]", i === on ? "opacity-100" : "opacity-30")}>
            <span className="block font-display text-sm font-semibold text-accent">{numbered ? String(i + 1).padStart(2, "0") : "—"}</span>
            <h3 className="mt-3 font-display text-[1.55rem] font-semibold leading-[1.12] tracking-[-0.025em] lg:text-[clamp(1.7rem,2.5vw,2.3rem)]">{p.title}</h3>
            <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-mute lg:text-base">{p.copy}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
