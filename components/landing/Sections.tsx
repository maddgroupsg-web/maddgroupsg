import Image from "next/image";
import { Suspense } from "react";
import { Check } from "lucide-react";
import type { Landing, Section } from "@/content/landing";
import { Reveal, SectionHeading } from "@/components/ui";
import FAQ from "@/components/FAQ";
import MediaLogos from "@/components/home/MediaLogos";
import Testimonials from "@/components/home/Testimonials";
import InstructorCarousel from "@/components/InstructorCarousel";
import LogoStrip from "@/components/landing/LogoStrip";
import LandingVideos from "@/components/landing/LandingVideos";
import LandingForm from "@/components/landing/LandingForm";
import CountUp from "@/components/landing/CountUp";
import HoverCards from "@/components/landing/HoverCards";
import { cn } from "@/lib/utils";

const pad = "py-16 lg:py-24 scroll-mt-16";
const cols: Record<number, string> = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };

// One landing page section. The page is just a list of these, in the order the content file gives.
export default function LandingSection({ s, form }: { s: Section; form: Landing["form"] }) {
  switch (s.type) {
    case "logos":
      return s.kind === "media" ? <MediaLogos title={s.title} compact /> : <LogoStrip kind={s.kind} title={s.title} note={s.note} />;

    // photo cards: programmes, groups, levels
    case "cards":
      return (
        <section id={s.id} className={cn(pad, s.tone === "alt" && "bg-ink-2")}>
          <div className="container-x">
            <Reveal><SectionHeading title={s.title} sub={s.sub} /></Reveal>
            <div className={cn("mt-10 grid gap-x-5 gap-y-10", cols[Math.min(4, Math.max(2, s.items.length))])}>
              {s.items.map((c, i) => (
                // sequence: each card rises in after the one before it, 1 then 2 then 3
                // and on wide screens they sit like steps: 1 lowest, each next one a step higher
                <Reveal key={c.title} {...(s.sequence ? { delay: i * 0.4, y: 48, duration: 0.8 } : {})} className={s.sequence ? STEP[Math.max(0, s.items.length - 1 - i)] : undefined}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-ink-3">
                    <Image src={c.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                    {s.sequence && <><div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" /><span className="absolute bottom-3 left-4 font-display text-6xl font-semibold leading-none tracking-[-0.05em] text-accent-2 lg:text-7xl">{i + 1}</span></>}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.02em]">{c.title}</h3>
                  {c.copy && <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{c.copy}</p>}
                </Reveal>
              ))}
            </div>
            {s.note && <p className="mt-8 text-[12.5px] text-white/45">{s.note}</p>}
          </div>
        </section>
      );

    // big photo beside text, sides alternating down the page; each row eases in as it comes into view
    case "rows":
      return (
        <section id={s.id} className={cn(pad, s.tone === "alt" && "bg-ink-2")}>
          <div className="container-x">
            <Reveal><SectionHeading align="center" title={s.title} sub={s.sub} /></Reveal>
            <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-24">
              {s.items.map((r, i) => (
                <div key={r.label} className="grid items-center gap-7 md:grid-cols-2 md:gap-12 lg:gap-20">
                  <Reveal x={i % 2 ? 40 : -40} y={0} duration={0.9} className={cn(i % 2 && "md:order-2")}>
                    <div className="relative aspect-[4/3] overflow-hidden bg-ink-3"><Image src={r.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
                  </Reveal>
                  <Reveal y={24} duration={0.9} delay={0.15}>
                    <p className="max-w-[30ch] font-display text-[clamp(1.35rem,1rem+1.3vw,2rem)] font-semibold leading-snug tracking-[-0.02em]">{r.text}</p>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case "hoverCards":
      return (
        <section id={s.id} className={cn(pad, s.tone === "alt" && "bg-ink-2")}>
          <div className="container-x">
            <Reveal><SectionHeading title={s.title} sub={s.sub} /></Reveal>
            <Reveal className="mt-10"><HoverCards items={s.items} /></Reveal>
          </div>
        </section>
      );

    // heading on the left (with an optional photo), a list of points on the right
    case "points":
      return (
        <section id={s.id} className={cn(pad, s.tone === "alt" && "bg-ink-2")}>
          <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <Reveal className="lg:sticky lg:top-24 lg:self-start">
              <SectionHeading title={s.title} sub={s.sub} />
              {s.image && <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden bg-ink-3 lg:block"><Image src={s.image} alt="" fill sizes="40vw" className="object-cover" /></div>}
            </Reveal>
            <div className="border-t border-white/12">
              {s.items.map((p, i) => (
                <Reveal key={p.title} className="grid gap-x-6 gap-y-2 border-b border-white/12 py-6 sm:grid-cols-[3.5rem_1fr] lg:py-7" stagger={false}>
                  <div className="font-display text-sm font-semibold text-accent">{s.numbered ? String(i + 1).padStart(2, "0") : "—"}</div>
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-[1.35rem]">{p.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{p.copy}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      );

    case "videos":
      return (
        <section id={s.id} className={cn(pad, "overflow-hidden")}>
          <div className="container-x"><Reveal><SectionHeading align="center" title={s.title} sub={s.sub} /></Reveal></div>
          <LandingVideos slugs={s.slugs} />
        </section>
      );

    case "stats":
      return (
        <section className="border-y border-white/12 bg-ink-2 py-10 lg:py-14">
          <div className="container-x">
            <div className={cn("grid gap-x-8 gap-y-8", s.items.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3")}>
              {s.items.map((x) => (
                <Reveal key={x.label} className="text-center">
                  <CountUp value={x.value} className="block font-display text-[clamp(1.9rem,1.4rem+1.6vw,2.75rem)] font-semibold leading-none tracking-[-0.03em] text-accent" />
                  <div className="mx-auto mt-2.5 max-w-[28ch] text-[13.5px] leading-snug text-white/75">{x.label}</div>
                </Reveal>
              ))}
            </div>
            {s.note && <p className="mt-8 text-[12.5px] text-white/45">{s.note}</p>}
          </div>
        </section>
      );

    // numbered stages, left to right
    case "steps":
      return (
        <section id={s.id} className={pad}>
          <div className="container-x">
            <Reveal><SectionHeading title={s.title} sub={s.intro} /></Reveal>
            <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-3">
              {s.steps.map((st) => (
                <Reveal key={st.title}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-ink-3"><Image src={st.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /></div>
                  <div className="mt-4 flex items-baseline gap-3 border-t border-white/12 pt-4">
                    <span className="font-display text-sm font-semibold text-accent">{st.n}</span>
                    <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.02em]">{st.title}</h3>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{st.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      );

    // a photo beside a few paragraphs, with short side notes underneath (mission, vision)
    case "text":
      return (
        <section id={s.id} className={pad}>
          <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal x={-24} y={0}><div className={cn("relative overflow-hidden bg-ink-3", s.portrait ? "mx-auto aspect-[4/5] max-w-[520px] lg:aspect-[3/4]" : "aspect-[4/3]")}><Image src={s.image} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div></Reveal>
            <Reveal x={24} y={0}>
              {s.titleAccent ? <h2 className="display">{s.title} <span className="text-accent">{s.titleAccent}</span></h2> : <SectionHeading title={s.title} />}
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-mute">{s.paras.map((p) => <p key={p}>{p}</p>)}</div>
              {s.asides && (
                <div className="mt-8 grid gap-6 border-t border-white/12 pt-6 sm:grid-cols-2">
                  {s.asides.map((a) => <div key={a.title}><h3 className="font-display text-base font-semibold">{a.title}</h3><p className="mt-1.5 text-[14px] leading-relaxed text-mute">{a.copy}</p></div>)}
                </div>
              )}
            </Reveal>
          </div>
        </section>
      );

    case "checks":
      return (
        <section className={cn(pad, "bg-ink-2")}>
          <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <Reveal><SectionHeading title={s.title} sub={s.sub} /></Reveal>
            <ul className="border-t border-white/12">
              {s.items.map((x) => <li key={x} className="flex gap-4 border-b border-white/12 py-5 text-[15.5px] leading-relaxed text-white/90"><Check size={18} className="mt-1 shrink-0 text-accent" />{x}</li>)}
            </ul>
          </div>
        </section>
      );

    case "packages":
      return (
        <section id={s.id} className={pad}>
          <div className="container-x">
            <Reveal><SectionHeading align="center" title={s.title} sub={s.sub} /></Reveal>
            <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
              {s.items.map((p, i) => (
                <Reveal key={p.name} className={cn("flex flex-col border p-6 sm:p-8", i === 1 ? "border-accent/70 bg-white/[0.04]" : "border-white/12")}>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{p.name}</h3>
                  <div className="mt-4 flex items-baseline gap-2"><span className="font-display text-5xl font-semibold tracking-[-0.04em]">{p.price}</span><span className="text-sm text-white/60">{p.per}</span></div>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-mute">{p.copy}</p>
                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-white/12 pt-5 text-[14.5px] text-white/90">{p.points.map((x) => <li key={x} className="flex gap-3"><Check size={16} className="mt-0.5 shrink-0 text-accent" />{x}</li>)}</ul>
                  <div className="mt-6 text-[13px] text-white/60">{p.billed}</div>
                  <a href="#trial" className={cn("btn mt-4", i === 1 ? "btn-primary" : "btn-outline")}><span className="btn-label" data-text={`Enquire about ${p.name}`}><span>Enquire about {p.name}</span></span></a>
                </Reveal>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-center text-[12.5px] leading-relaxed text-white/45">{s.note}</p>
          </div>
        </section>
      );

    case "quote":
      return (
        <section className={pad}>
          <Reveal className="container-x max-w-4xl text-center">
            <blockquote className="font-display text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-medium leading-snug tracking-[-0.015em]">“{s.text}”</blockquote>
            <div className="mt-6 text-[15px] font-semibold">{s.name}</div>
            {s.sub && <div className="mt-1 text-[13.5px] text-accent">{s.sub}</div>}
          </Reveal>
        </section>
      );

    // the same scrolling instructor carousel as the Instructors page
    case "instructors":
      return (
        <section id="instructors" className={cn(pad, "overflow-hidden bg-ink-2")}>
          <div className="container-x"><Reveal><SectionHeading align="center" title={s.title} sub={s.copy} /></Reveal></div>
          <div className="mt-10"><Suspense fallback={null}><InstructorCarousel initial={s.initial} only={s.only} bookHref="#trial" /></Suspense></div>
        </section>
      );

    case "reviews":
      return <Testimonials />;

    case "form":
      return <section id="trial" className={pad}><div className="container-x"><Reveal><LandingForm form={form} /></Reveal></div></section>;

    case "faq":
      return (
        <section id="faq" className={cn(pad, "bg-ink-2")}>
          <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <Reveal><SectionHeading title="Frequently asked questions" /></Reveal>
            <Reveal delay={0.1}><FAQ items={s.items} /></Reveal>
          </div>
        </section>
      );
  }
}

// stair offsets for sequenced cards (index = how many steps up from the top card)
const STEP = ["", "lg:mt-20", "lg:mt-40", "lg:mt-60"];
