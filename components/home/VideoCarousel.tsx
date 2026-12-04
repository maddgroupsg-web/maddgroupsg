"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Play, ArrowLeft, ArrowRight } from "lucide-react";
import { featuredVideos, type Vid } from "@/content/videos";
import { Reveal, SectionHeading } from "@/components/ui";
import VideoPlayerModal from "@/components/VideoPlayerModal";

// A belt of performance cards that glides sideways by itself. It moves with a transform (not by scrolling), so
// it stays smooth at slow speeds. It pauses under the pointer and while `stopped`, can be dragged or swiped,
// and has arrow buttons underneath (`children` sits between them). The list is repeated so it wraps without a seam.
const SPEED = 42; // px per second
const ARROW = "btn-sq flex h-12 w-12 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-ink";
export function VideoBelt({ list, onOpen, stopped = false, className = "", children }: { list: Vid[]; onOpen: (v: Vid) => void; stopped?: boolean; className?: string; children?: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const st = useRef({ pos: 0, extra: 0, hover: false, hold: 0, drag: null as null | { x: number; pos: number; moved: boolean }, period: 0, step: 336 });
  const halt = useRef(stopped);
  useEffect(() => { halt.current = stopped; }, [stopped]);
  const reps = Math.max(2, Math.ceil(10 / Math.max(1, list.length)));

  useEffect(() => {
    const el = track.current; if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const measure = () => {
      const cards = el.querySelectorAll<HTMLElement>("[data-card]");
      if (cards.length > list.length) st.current.period = cards[list.length].offsetLeft - cards[0].offsetLeft;
      if (cards.length > 1) st.current.step = cards[1].offsetLeft - cards[0].offsetLeft;
    };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    let raf = 0, last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      const s = st.current;
      if (s.period > 0) {
        if (s.extra) { const k = Math.abs(s.extra) < 0.5 ? s.extra : s.extra * Math.min(1, dt * 7); s.pos += k; s.extra -= k; }
        else if (!s.drag && !s.hover && !halt.current && !still && t > s.hold) s.pos += SPEED * dt;
        s.pos = ((s.pos % s.period) + s.period) % s.period;
        el.style.transform = `translate3d(${-s.pos}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [list.length]);

  const nudge = (dir: number) => { st.current.extra += dir * st.current.step; };
  return (
    <>
      <div className={`overflow-hidden touch-pan-y select-none ${className}`}
        onMouseEnter={() => { st.current.hover = true; }} onMouseLeave={() => { st.current.hover = false; }}
        onPointerDown={(e) => { if (e.pointerType === "mouse" && e.button !== 0) return; st.current.drag = { x: e.clientX, pos: st.current.pos, moved: false }; st.current.extra = 0; }}
        onPointerMove={(e) => { const d = st.current.drag; if (!d) return; const dx = e.clientX - d.x; if (!d.moved && Math.abs(dx) < 6) return; d.moved = true; st.current.pos = d.pos - dx; }}
        onPointerUp={() => { const d = st.current.drag; if (d?.moved) st.current.hold = performance.now() + 2500; setTimeout(() => { st.current.drag = null; }, 0); }}
        onPointerCancel={() => { st.current.drag = null; }}
        onClickCapture={(e) => { if (st.current.drag?.moved) { e.preventDefault(); e.stopPropagation(); } }}
        onDragStart={(e) => e.preventDefault()}>
        <div ref={track} className="flex w-max gap-4 pb-2 will-change-transform">
          {Array.from({ length: reps }, (_, r) => list.map((v) => <VideoCard key={`${v.slug}-${r}`} v={v} onOpen={() => onOpen(v)} hidden={r > 0} />))}
        </div>
      </div>
      <div className="container-x mt-9 flex items-center justify-center gap-3">
        <button onClick={() => nudge(-1)} aria-label="Previous videos" className={ARROW}><ArrowLeft size={18} /></button>
        {children}
        <button onClick={() => nudge(1)} aria-label="More videos" className={ARROW}><ArrowRight size={18} /></button>
      </div>
    </>
  );
}

// Homepage: a gliding row of performance videos. Hover plays the silent loop; click opens the full video.
export default function VideoCarousel() {
  const [open, setOpen] = useState<Vid | null>(null);
  return (
    <section className="relative py-20 lg:py-28 bg-ink-2 overflow-hidden">
      <div className="container-x">
        <Reveal><SectionHeading align="center" title="What people are watching" sub="Click any performance to watch it in full." /></Reveal>
      </div>
      <VideoBelt list={featuredVideos} onOpen={setOpen} stopped={!!open} className="mt-12">
        <Link href="/performances" className="btn btn-primary"><span className="btn-label" data-text="All performances"><span>All performances</span></span></Link>
      </VideoBelt>
      <VideoPlayerModal video={open} onClose={() => setOpen(null)} />
    </section>
  );
}

// Portrait performance card: event and style top-left, title and crew bottom-left.
// Hover plays the silent loop; click opens the full video.
export function VideoCard({ v, onOpen, className = "", hidden }: { v: Vid; onOpen: () => void; className?: string; hidden?: boolean }) {
  return (
    <button data-card onClick={onOpen} aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined} aria-label={`Watch ${v.title}`} className={`group relative shrink-0 w-[72vw] sm:w-[42vw] lg:w-[25vw] xl:w-[22vw] aspect-[3/4] overflow-hidden border border-white/10 bg-ink-3 text-left ${className}`}
      onMouseEnter={(e) => { const vid = e.currentTarget.querySelector("video"); vid?.play().catch(() => {}); }} onMouseLeave={(e) => { const vid = e.currentTarget.querySelector("video"); if (vid) { vid.pause(); vid.currentTime = 0; } }}>
      <Image src={v.poster} alt={v.title} fill sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      {v.loop && <video src={v.loop} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink/90" />
      <div className="absolute left-4 top-4 text-[12px] leading-snug text-white/85">
        <div>{v.event}</div>
        <div className="text-white/60">{v.style}</div>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
        <div className="font-display text-xl lg:text-2xl font-semibold leading-tight tracking-[-0.02em]">{v.title}</div>
        <div className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-white/65"><Play size={12} fill="currentColor" /> Watch{v.crew && v.crew !== v.title ? ` · ${v.crew}` : ""}</div>
      </div>
    </button>
  );
}
