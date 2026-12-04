"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Play, X } from "lucide-react";
import { slotsFor, type ProgrammeItem } from "@/content/programmes";
import { PRIVATE_BOOKING_URL } from "@/content/site";
import { cn, pickProgramme, pickSlots } from "@/lib/utils";

const Label = ({ children }: { children: string }) => <span className="btn-label" data-text={children}><span>{children}</span></span>;

// The programmes on an age page: one card each, with the photo, the name, the opening lines and ONE button that
// leads to the right next step for that programme (see `go` in content/programmes.ts). "Read more" opens the
// full write-up; it is in the page from the start, so search engines read all of it.
export default function ProgrammeCards({ items, images, band }: { items: ProgrammeItem[]; images: string[]; band: [number, number] }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);

  const action = (it: ProgrammeItem, cls: string) => {
    const done = () => setOpen(null);
    if (it.go === "private") return <a href={PRIVATE_BOOKING_URL} target="_blank" rel="noopener" className={cls}><Label>Book a private lesson</Label></a>;
    if (it.go === "open") return <Link href="/open-classes" className={cls}><Label>See open classes</Label></Link>;
    const label = it.go === "audition" ? "Enquire about auditions" : it.go === "trial" ? "Book a trial" : "Enquire";
    if (it.go && slotsFor(it, band).length) return <a href="#classes" onClick={() => { done(); pickSlots(it.slots!); }} className={cls}><Label>{label}</Label></a>;
    return <a href="#signup" onClick={() => { done(); pickProgramme(it.title); }} className={cls}><Label>{it.go === "trial" ? "Enquire" : label}</Label></a>;
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it, i) => (
        <article key={it.title} className="group flex flex-col border border-white/10 bg-ink-2">
          <button type="button" onClick={() => setOpen(i)} aria-label={`Read more about ${it.title}`} className="relative block aspect-[4/3] w-full overflow-hidden bg-ink-3">
            <Image src={images[i % images.length]} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" />
            {it.badge && <span className="absolute left-3 top-3 bg-cyan px-2 py-1 text-[10.5px] font-semibold tracking-[0.08em] text-ink">{it.badge}</span>}
          </button>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-[1.2rem] font-semibold leading-[1.15] tracking-[-0.02em]">{it.title}</h3>
            <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-white/65">{it.paragraphs[0]}</p>
            <div className="mt-auto grid gap-2.5 pt-5">
              {action(it, "btn btn-primary w-full !py-2.5")}
              <button type="button" onClick={() => setOpen(i)} className="flex items-center justify-center gap-1.5 py-1 text-[13px] font-medium text-white/70 transition-colors hover:text-white">Read more <ArrowRight size={14} /></button>
            </div>
          </div>

          {/* the full write-up */}
          <div role="dialog" aria-modal="true" aria-label={it.title} className={open === i ? "fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6" : "hidden"}>
            <div className="absolute inset-0 bg-black/80 animate-[fadeIn_.25s_ease-out]" onClick={() => setOpen(null)} />
            <div className="relative max-h-[92svh] w-full max-w-[720px] overflow-y-auto border border-white/12 bg-[#0b0d10] shadow-2xl shadow-black/80 animate-[popIn_.4s_cubic-bezier(.22,1,.36,1)]">
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-ink/60 text-white/80 hover:text-white"><X size={20} /></button>
              <div className="relative aspect-[16/7] w-full bg-ink-3">
                <Image src={images[i % images.length]} alt="" fill sizes="720px" loading="lazy" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10] via-[#0b0d10]/20 to-transparent" />
              </div>
              <div className="p-6 pt-2 sm:p-8 sm:pt-2">
                {it.badge && <span className="bg-cyan px-2 py-1 text-[10.5px] font-semibold tracking-[0.08em] text-ink">{it.badge}</span>}
                <div className={cn("pr-8 font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.02em] sm:text-[1.9rem]", it.badge && "mt-3")}>{it.title}</div>
                {it.when && <p className="mt-2 text-[13px] text-white/60">{it.when}</p>}
                <div className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-white/75">
                  {it.paragraphs.map((p) => <p key={p}>{p}</p>)}
                  {it.bullets && (<div>{it.bullets.lead && <p className="font-semibold text-white">{it.bullets.lead}</p>}<ul className="mt-1.5 space-y-1">{it.bullets.items.map((b) => <li key={b} className="flex gap-2"><span className="text-cyan">•</span><span>{b}</span></li>)}</ul></div>)}
                  {it.closing?.map((p) => <p key={p}>{p}</p>)}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {action(it, "btn btn-primary !py-2.5")}
                  {it.video && <a href={it.video} target="_blank" rel="noopener" className="btn btn-outline !py-2.5"><Play size={14} /><Label>Watch video</Label></a>}
                  {it.moreInfo && <Link href={it.moreInfo} className="btn btn-ghost">More info <ArrowRight size={16} /></Link>}
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
