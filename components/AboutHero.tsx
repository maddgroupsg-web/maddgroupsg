"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { maddGroup } from "@/content/home";
import { byId } from "@/content/videos";
import { BOOK_TRIAL_URL } from "@/content/site";
import { Button } from "@/components/ui";
import { toSentence } from "@/lib/utils";

// About page hero: the line "One group. Four brands. Endless possibilities." on the left, and the four brands as
// tall photo strips on the right, set at staggered heights (as on artistes.maddspace.com.sg). Each strip plays
// its performance clip on hover and links to that brand.
const clips: Record<string, string> = {
  LEARN: "mj-2025-dap-c",
  ACHIEVE: "mts-2026-34-mixxie",
  CREATE: "rec-2026-kstars-hot-sauce",
  LAUNCH: "mj-2025-maddartistes",
};
// a sharp portrait photo for each strip (the clip only plays on hover)
const photos: Record<string, string> = {
  LEARN: "/images/classes/age-3-5/age-3-5-02.jpg",
  ACHIEVE: "/images/classes/dsa/dsa-05.jpg",
  CREATE: "/images/crew/kstars-03.jpg",
  LAUNCH: "/images/crew/maddartistes-09.jpg",
};
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function AboutHero() {
  const reduce = useReducedMotion();
  const pillars = maddGroup.pillars;
  return (
    <section className="relative overflow-hidden bg-ink" aria-label="The MADD Group"
      style={{ background: "radial-gradient(ellipse at 84% 8%, rgba(97,50,121,0.35), transparent 45%), radial-gradient(ellipse at 0% 92%, rgba(52,61,146,0.25), transparent 38%), var(--color-ink)" }}>
      <div className="container-x relative grid min-h-[100svh] items-center gap-12 pt-32 pb-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:pb-20">
        <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
          <div className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white/65 sm:text-sm">Learn. Achieve. Create. Launch.</div>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,1.5rem+3.6vw,4.75rem)] font-semibold leading-[1] tracking-[-0.045em]">
            One group.<br /><span className="text-[#e2b85f]">Four brands.</span><br />Endless possibilities.
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-[17px]">{maddGroup.copy[0]}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={BOOK_TRIAL_URL}>BOOK A TRIAL CLASS</Button>
            <Button href="/instructors" variant="outline">SEE OUR INSTRUCTORS</Button>
          </div>
        </motion.div>

        {/* the four brands, staggered up and down */}
        <div className="flex gap-2.5 sm:gap-3 lg:gap-4">
          {pillars.map((p, i) => {
            const v = byId(clips[p.verb]);
            return (
              // the outer box sets the staggered height; the inner one animates, so the two transforms never clash.
              // The strips arrive in turn from alternate sides: first from above, second from below, and so on
              <div key={p.verb} className={`min-w-0 flex-1 ${i % 2 ? "translate-y-8 lg:translate-y-14" : "-translate-y-2 lg:-translate-y-4"}`}>
              <motion.div initial={reduce ? false : { opacity: 0, y: i % 2 ? 110 : -110 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.25 + i * 0.16, ease: EASE }}>
                <Link href={p.href} aria-label={`${toSentence(p.name)}: ${toSentence(p.verb)}`}
                  className="group relative block h-[46svh] min-h-[300px] overflow-hidden border border-white/15 bg-ink-3 transition-colors hover:border-white/50 lg:h-[64svh] lg:max-h-[640px]"
                  onMouseEnter={(e) => { e.currentTarget.querySelector("video")?.play().catch(() => {}); }}
                  onMouseLeave={(e) => { const vid = e.currentTarget.querySelector("video"); if (vid) { vid.pause(); vid.currentTime = 0; } }}>
                  <Image src={photos[p.verb]} alt="" fill priority sizes="(max-width: 1024px) 25vw, 14vw" className="object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105" />
                  {v.loop && <video src={v.loop} muted loop playsInline preload="none" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3.5 lg:p-4">
                    <Image src={p.logo} alt="" width={160} height={160} className="h-8 w-auto object-contain object-left sm:h-10 lg:h-12" />
                    <div className="mt-2 bg-clip-text font-display text-[0.95rem] font-semibold leading-none tracking-[-0.02em] text-transparent sm:text-lg lg:text-xl" style={{ backgroundImage: p.grad }}>{p.verb}</div>
                    <div className="mt-1 hidden text-[11px] font-medium uppercase leading-tight tracking-[0.08em] text-white/70 sm:block">{p.name}</div>
                  </div>
                </Link>
              </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
