"use client";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Tall photo cards showing only a title. Hovering (or tapping on a phone) darkens the photo and the words
// rise in from below.
export default function HoverCards({ items }: { items: { title: string; copy: string; image: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((c, i) => {
        const on = open === i;
        return (
          <button key={c.title} type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)}
            className="group relative block aspect-[3/4] w-full overflow-hidden bg-ink-3 text-left md:aspect-[4/5]">
            <Image src={c.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className={cn("object-cover transition-transform duration-700 group-hover:scale-105", on && "scale-105")} />
            <div className={cn("absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/5 transition-colors duration-500 group-hover:bg-ink/85", on && "bg-ink/85")} />
            <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] lg:text-[2.1rem]">{c.title}</h3>
              <div className={cn("grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:grid-rows-[1fr]", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <p className={cn("min-h-0 overflow-hidden text-[14px] leading-relaxed text-white/85 opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:text-[14.5px]", on && "opacity-100")}>
                  <span className="block pt-3">{c.copy}</span>
                </p>
              </div>
              <div className={cn("mt-3 text-[12.5px] text-white/60 transition-opacity group-hover:opacity-0", on && "opacity-0")}><span className="md:hidden">Tap to read +</span><span className="hidden md:inline">Hover to read +</span></div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
