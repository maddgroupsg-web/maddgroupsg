import type { Metadata } from "next";
import Image from "next/image";
import Shell from "@/components/Shell";
import { seo } from "@/content/seo";
import { holidayCamps as hc, type Camp } from "@/content/misc";
import { testimonials } from "@/content/home";
import PageHero from "@/components/PageHero";
import Carousel from "@/components/Carousel";
import FinalCta from "@/components/home/FinalCta";
import { Button, Reveal, SectionHeading } from "@/components/ui";
import { galleryFor } from "@/content/programmes";
import { cn, toSentence } from "@/lib/utils";
import { Calendar, Check, Clock, MapPin, Tag, Users } from "lucide-react";

// Holiday camps. Everything on this page (season, promotion, camps, dates, fees, posters, sign-up links)
// comes from content/misc.ts → holidayCamps, which follows maddspace.com.sg/holiday-camps.
export const metadata: Metadata = { title: seo["/holiday-camps"].title, description: seo["/holiday-camps"].description, alternates: { canonical: "/holiday-camps" } };
const g = galleryFor({ gallery: "holiday-camps", galleryCount: 8 });
const open = hc.camps.filter((c) => c.sessions.length > 0);
const closed = hc.camps.filter((c) => c.sessions.length === 0);
const name = (c: Camp) => toSentence(c.title);

export default function Page() {
  const t = testimonials[2];
  return (
    <Shell>
      <PageHero eyebrow={`${hc.season} · ${hc.status}`} title="HOLIDAY CAMPS" sub={<>{hc.intro[0]} {hc.intro[1]}</>} image={g[1]} tall>
        <Button href="#camps">CHOOSE YOUR CAMP</Button><Button href="#promotion" variant="outline">BRING A FRIEND PROMOTION</Button>
      </PageHero>

      {/* intro + bring-a-friend prices */}
      <section id="promotion" className="scroll-mt-24 border-y border-white/12 bg-ink-2 py-14 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <Reveal>
            <h2 className="font-display text-[clamp(1.8rem,1.3rem+1.6vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{toSentence(hc.promoTitle)}</h2>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-mute">{hc.intro.slice(2).map((p) => <p key={p}>{p}</p>)}</div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {hc.promo.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className={cn("flex flex-col border p-5 sm:p-6", p.tag ? "border-accent/70 bg-white/[0.04]" : "border-white/12")}>
                <div className="min-h-[3.4em]">
                  {p.tag && <div className="text-[12px] font-semibold text-accent">{toSentence(p.tag)}</div>}
                  <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.02em]">{p.title}</h3>
                </div>
                <dl className="mt-4 divide-y divide-white/10 border-t border-white/10 text-[14px]">
                  {p.rows.map(([who, price]) => <div key={who} className="flex items-baseline justify-between gap-3 py-2.5"><dt className="text-white/70">{who}</dt><dd className="font-display text-base font-semibold text-white">{price}</dd></div>)}
                </dl>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* the camps */}
      <section id="camps" className="scroll-mt-24 py-16 lg:py-24">
        <div className="container-x">
          <Reveal><div className="mb-3 inline-block bg-accent px-2.5 py-1 text-[12px] font-semibold text-ink">{toSentence(hc.status)}</div><SectionHeading title={hc.season} sub={hc.intro[1]} /></Reveal>
          {/* jump links */}
          <nav aria-label="Camps" className="mt-7 flex flex-wrap gap-2">
            {open.map((c) => <a key={c.id} href={`#${c.id}`} className="border border-white/15 px-3.5 py-2 text-[13px] text-white/85 transition-colors hover:border-white/60 hover:text-white">{name(c)} <span className="text-white/50">· {c.type}</span></a>)}
          </nav>

          <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
            {open.map((c, i) => (
              <article key={c.id} id={c.id} className="grid scroll-mt-28 items-start gap-7 lg:grid-cols-2 lg:gap-14">
                <Reveal x={i % 2 ? 32 : -32} y={0} duration={0.8} className={cn("lg:sticky lg:top-28", i % 2 && "lg:order-2")}>
                  <div className="relative aspect-square overflow-hidden bg-ink-3"><Image src={c.image} alt={`${name(c)} poster`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
                </Reveal>
                <Reveal y={24} duration={0.8} delay={0.1}>
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
                    <span className="bg-accent px-2.5 py-1 text-ink">{c.type}</span>
                    {c.tag && <span className="border border-accent/70 px-2.5 py-1 text-accent">{toSentence(c.tag)}</span>}
                  </div>
                  <h3 className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{name(c)}</h3>

                  <div className="mt-6">
                    <div className="flex items-center gap-2 text-[13px] font-medium text-white/65"><Calendar size={15} className="text-accent" />Dates</div>
                    <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {c.sessions.map((s) => (
                        <li key={s.code} className="border border-white/12 bg-white/[0.03] px-3.5 py-2.5">
                          <div className="flex items-baseline gap-2.5"><span className="font-display text-[13px] font-semibold text-accent">{s.code}</span><span className="text-[15px] font-medium text-white">{s.date}</span></div>
                          {s.note && <div className="mt-0.5 text-[12.5px] text-white/60">{s.note}</div>}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <dl className="mt-6 grid gap-x-6 gap-y-4 border-y border-white/12 py-5 sm:grid-cols-2">
                    <Fact icon={<Users size={15} />} label="Age Group" value={c.ages} note={c.agesNote} />
                    <Fact icon={<Clock size={15} />} label="Time" value={c.time} />
                    <Fact icon={<MapPin size={15} />} label="Venue" value={c.venue} />
                    <Fact icon={<Tag size={15} />} label="Fees" value={c.fee} />
                  </dl>

                  <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-mute">{c.copy.map((p) => <p key={p}>{p}</p>)}</div>
                  {c.includes.length > 0 && <ul className="mt-5 space-y-2.5 text-[14.5px] text-white/90">{c.includes.map((x) => <li key={x} className="flex gap-3"><Check size={16} className="mt-0.5 shrink-0 text-accent" />{x}</li>)}</ul>}
                  <div className="mt-7"><Button href={c.url}>Sign Up Here!</Button></div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* camps with no dates this holiday */}
      {closed.length > 0 && (
        <section className="border-t border-white/12 bg-ink-2 py-14 lg:py-20">
          <div className="container-x">
            <Reveal><SectionHeading title="Not available this holiday" /></Reveal>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {closed.map((c, i) => (
                <Reveal key={c.id} delay={i * 0.1} className="grid grid-cols-[112px_1fr] gap-5 border border-white/12 p-4 sm:grid-cols-[150px_1fr] sm:p-5">
                  <div className="relative aspect-square overflow-hidden bg-ink-3"><Image src={c.image} alt={`${name(c)} poster`} fill sizes="150px" className="object-cover opacity-60 grayscale" /></div>
                  <div>
                    <div className="text-[12px] font-semibold text-white/55">{c.type} · Dates: Not available</div>
                    <h3 className="mt-1 font-display text-xl font-semibold leading-snug tracking-[-0.02em]">{name(c)}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-mute line-clamp-4">{c.copy[0]}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal><SectionHeading title={hc.parentsTitle} /><blockquote className="mt-6 border border-white/12 bg-white/[0.03] p-6 text-lg leading-relaxed">“{t.quote}”<footer className="mt-4 text-[13px] font-medium text-accent">{t.name}, MADDspace Parent</footer></blockquote></Reveal>
          <Reveal delay={0.1}><Carousel images={g} alt="MADDspace holiday camp participants" /></Reveal>
        </div>
      </section>
      <FinalCta image={g[4]} primary={{ label: "CHOOSE YOUR CAMP", href: "#camps" }} secondary={{ label: "BRING A FRIEND PROMOTION", href: "#promotion" }} />
    </Shell>
  );
}

function Fact({ icon, label, value, note }: { icon: React.ReactNode; label: string; value: string; note?: string }) {
  return (
    <div>
      <dt className="flex items-center gap-2 text-[13px] font-medium text-white/65"><span className="text-accent">{icon}</span>{label}</dt>
      <dd className="mt-1 text-[15px] font-medium text-white">{value}{note && <span className="mt-0.5 block text-[12.5px] font-normal text-white/60">{note}</span>}</dd>
    </div>
  );
}
