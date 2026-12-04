"use client";
import Image from "next/image";
import Link from "next/link";
import { maddGroup } from "@/content/home";
import { Reveal } from "@/components/ui";
import { toSentence } from "@/lib/utils";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

// The MADD Group — centred heading + four flush photo panels. The section pins while you scroll and the
// panels light up one by one. On a computer they sit side by side; on a phone the row also slides sideways
// as you scroll down, so each brand comes into view in turn. With reduced motion it is a plain swipe row.
export default function MaddGroupPanels() {
  const reduce = useReducedMotion();
  const row = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  // how far the row has to slide to bring its last panel in (0 on a computer, where all four fit)
  const dist = useMotionValue(0);
  useEffect(() => {
    const measure = () => {
      if (!row.current || !track.current) return;
      const cs = getComputedStyle(row.current);
      const room = row.current.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      dist.set(Math.max(0, track.current.offsetWidth - room));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (row.current) ro.observe(row.current);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, [dist]);
  const x = useTransform([scrollYProgress, dist], ([p, d]: number[]) => -d * Math.min(1, Math.max(0, (p - 0.06) / 0.8)));
  const bar = useTransform(scrollYProgress, [0.06, 0.86], [0.25, 1]);
  return (
    <section id="madd-group" ref={section} className={reduce ? "relative" : "relative h-[240svh] lg:h-[260vh]"}>
      <div className={`relative overflow-hidden ${reduce ? "py-20" : "sticky top-0 h-[100svh] pt-[84px] pb-5 lg:pt-[104px] lg:pb-6 flex flex-col justify-start"}`}>
      <div className="container-x relative">
        <Reveal className="text-center max-w-3xl mx-auto">
          <h2 className="display">Not your regular performing arts school</h2>
          <p className="mt-3 lg:mt-4 text-[13.5px] leading-normal sm:text-base sm:leading-relaxed text-white/70">Beyond weekly singing and dance classes, we offer dedicated pathways in internationally recognised examinations, DSA preparation, competitive performance, artiste development and professional music production through our four specialised brands.</p>
        </Reveal>

        <div ref={row} className={`mt-7 lg:mt-8 -mx-4 px-4 lg:mx-0 lg:px-0 ${reduce ? "overflow-x-auto lg:overflow-visible snap-x snap-mandatory hide-scrollbar" : ""}`}>
          <motion.div ref={track} style={reduce ? undefined : { x }} className="flex lg:grid lg:grid-cols-4 lg:overflow-hidden min-w-max lg:min-w-0 will-change-transform">
            {maddGroup.pillars.map((p, i) => (
              <Panel key={p.name} p={p} i={i} n={maddGroup.pillars.length} progress={scrollYProgress} dist={dist} reduce={!!reduce} />
            ))}
          </motion.div>
        </div>
        {!reduce && <div aria-hidden className="lg:hidden mt-5 h-px bg-white/15"><motion.div className="h-full origin-left bg-white" style={{ scaleX: bar }} /></div>}
      </div>
      </div>
    </section>
  );
}

type Pillar = (typeof maddGroup.pillars)[number];
function Panel({ p, i, n, progress, dist, reduce }: { p: Pillar; i: number; n: number; progress: MotionValue<number>; dist: MotionValue<number>; reduce: boolean }) {
  // 0 → 1 as this panel lights up. When the row slides (phone), each panel lights just before it takes the lead.
  const lit = useTransform([progress, dist], ([v, d]: number[]) => {
    const a = d > 0 ? 0.1 + (i - 1) * 0.27 : 0.08 + (i / n) * 0.72;
    return Math.min(1, Math.max(0, (v - a) / 0.18));
  });
  const filter = useTransform(lit, (t) => `saturate(${0.15 + 0.85 * t}) brightness(${0.45 + 0.55 * t})`);
  const opacity = useTransform(lit, (t) => 0.35 + 0.65 * t);
  const still = reduce || i === 0; // first panel always lit
  return (
    <motion.div className="snap-start shrink-0 w-[78vw] sm:w-[48vw] lg:w-auto" style={still ? undefined : { opacity }}>
      <Link href={p.href} className="group relative block h-[min(47svh,104vw)] lg:h-[min(58vh,600px)] overflow-hidden">
        <motion.div className="absolute inset-0" style={still ? undefined : { filter }}>
          <Image src={p.image} alt={`${p.name} — ${p.verb}`} fill sizes="(max-width: 1024px) 78vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </motion.div>
        <div className="absolute -inset-px bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
        <div className="absolute -inset-x-px -bottom-px h-[60%] bg-gradient-to-t from-ink via-ink/85 to-transparent" />
        <div className="absolute -inset-x-px -bottom-px h-6 bg-ink" />
        {i > 0 && <div className="hidden lg:block absolute inset-y-0 left-0 w-px bg-white/10" />}
        {p.logo && <div className="absolute top-4 right-4 lg:top-5 lg:right-5 h-14 w-14 sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px] flex items-start justify-end"><Image src={p.logo} alt="" width={160} height={160} className="max-h-full w-auto object-contain object-right-top drop-shadow-[0_2px_10px_rgba(0,0,0,.6)]" /></div>}
        <div className="absolute inset-x-0 bottom-4 lg:bottom-auto lg:top-[44%] px-5 lg:px-6">
          <div className="font-display text-[2rem] lg:text-[clamp(1.9rem,2.6vw,2.5rem)] font-semibold leading-none tracking-[-0.03em] bg-clip-text text-transparent" style={{ backgroundImage: p.grad }}>{p.verb}</div>
          <div className="mt-2 font-display text-lg lg:text-[clamp(1rem,1.35vw,1.3rem)] font-semibold leading-tight tracking-[-0.02em] whitespace-nowrap">{toSentence(p.name)}</div>
          <p className="mt-3 min-h-[6.5em] text-[13px] lg:text-[13.5px] leading-relaxed text-white/80 max-w-[34ch] line-clamp-4">{p.copy}</p>
          <span className="mt-3 inline-block text-[13px] font-medium text-white underline decoration-white/40 underline-offset-4 group-hover:decoration-white">Explore</span>
        </div>
      </Link>
    </motion.div>
  );
}
