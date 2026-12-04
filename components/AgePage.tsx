import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Shell from "@/components/Shell";
import PageHero from "@/components/PageHero";
import ProgrammeCards from "@/components/ProgrammeCards";
import AgeClasses from "@/components/AgeClasses";
import Carousel from "@/components/Carousel";
import InstructorsBand from "@/components/InstructorsBand";
import VideoRow from "@/components/VideoRow";
import LandingForm from "@/components/landing/LandingForm";
import { Button, Reveal, SectionHeading } from "@/components/ui";
import { agePages, byAge, byType, galleryFor, slotsFor } from "@/content/programmes";
import { schedule } from "@/content/schedule";
import type { BookingKind } from "@/lib/booking";
import { toSentence } from "@/lib/utils";

// "10 – 21" or "5 and up" → the ages a programme page covers
const span = (ages: string): [number, number] => { const n = ages.match(/[\d.]+/g)!.map(Number); return [n[0], n[1] ?? 99]; };

// One layout for the four age pages (Preschool, Junior kids, Pre-teens & teens, Youth / adults):
// hero → programmes → this term's classes → videos → instructors → student photos → where next → sign-up form.
// A page with no group classes on the timetable for its ages (Youth / adults) skips the class list and leads
// with open classes instead.
export default function AgePage({ slug, video }: { slug: string; video?: { poster: string; loop?: string } }) {
  const page = agePages.find((p) => p.slug === slug)!;
  const images = galleryFor(page);
  const classes = schedule.some((s) => s.minAge < page.band[1] && s.maxAge > page.band[0] && !s.audition);
  const band: [number, number] = classes ? page.band : [0, 0]; // no class list → every button leads to the form
  const at = byAge.findIndex((a) => a.href === "/" + slug);
  const next = byAge[at + 1];
  const related = byType.filter((t) => { const [a, b] = span(t.ages); return a < page.band[1] && b > page.band[0]; });

  // the form at the end: everything on the page except what is booked elsewhere (private lessons, open classes)
  const inForm = page.items.filter((it) => it.go !== "private" && it.go !== "open");
  const kinds: Record<string, BookingKind> = Object.fromEntries(inForm.map((it) => [it.title, it.go === "audition" ? "audition" : it.go === "trial" && slotsFor(it, page.band).length ? "trial" : "enquiry"]));

  return (
    <Shell>
      <PageHero title={page.h1} sub={"(" + page.ages + ")"} image={video?.poster ?? images[0]} video={video?.loop}>
        {classes ? (<>
          <Button href="#classes">BOOK A TRIAL CLASS</Button>
          <Button href="#programmes" variant="outline">SEE PROGRAMMES</Button>
        </>) : (<>
          <Button href="/open-classes">SEE OPEN CLASSES</Button>
          <Button href="#signup" variant="outline">ENQUIRE</Button>
        </>)}
      </PageHero>

      <section id="programmes" className="scroll-mt-20 py-16 lg:py-20">
        <div className="container-x">
          <Reveal><SectionHeading title="WHAT WE OFFER" /></Reveal>
          <div className="mt-8"><ProgrammeCards items={page.items} images={images} band={band} /></div>
        </div>
      </section>

      {classes && (
        <section id="classes" className="scroll-mt-20 bg-ink-2 py-16 lg:py-20">
          <div className="container-x">
            <Reveal><SectionHeading title="This term's classes" /></Reveal>
            <div className="mt-8"><AgeClasses band={page.band} /></div>
          </div>
        </section>
      )}

      <VideoRow page={"/" + slug} />

      <InstructorsBand bookHref={classes ? "#classes" : "#signup"} />

      <section className="py-16 lg:py-20">
        <div className="container-x">
          <Reveal><SectionHeading title="OUR STUDENTS" sub="Real MADDspace students from this age group — in class, at showcases and on stage." /></Reveal>
          <div className="mt-8"><Carousel images={images} alt={"MADDspace " + toSentence(page.h1) + " students"} /></div>
          <div className="mt-8"><Button href="/performances" variant="ghost">PERFORMANCE VIDEOS</Button></div>
        </div>
      </section>

      <section className="bg-ink-2 py-16 lg:py-20">
        <div className="container-x grid gap-4 lg:grid-cols-[1fr_1.15fr]">
          <Link href={next?.href ?? "/classes"} className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden bg-ink-3 p-6 lg:p-8">
            <Image src={next?.image ?? images[1]} alt="" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
            <div className="relative">
              <div className="eyebrow">{next ? "Next age group" : "Programmes"}</div>
              <div className="mt-2 flex items-end justify-between gap-4">
                <div>
                  <div className="font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.03em] lg:text-[2.3rem]">{next ? toSentence(next.title) : "All programmes"}</div>
                  {next && <div className="mt-1 text-[14px] text-white/70">{next.ages}</div>}
                </div>
                <ArrowRight size={22} className="mb-1.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
              </div>
            </div>
          </Link>
          <div className="border border-white/10 bg-ink p-6 lg:p-8">
            <div className="eyebrow">By type</div>
            <ul className="mt-3">
              {related.map((t) => (
                <li key={t.href} className="border-b border-white/10 last:border-b-0">
                  <Link href={t.href} className="group/l flex items-baseline gap-4 py-[13px] text-white/75 transition-colors hover:text-white">
                    <span className="font-display text-[19px] font-medium leading-none tracking-[-0.03em]">{t.title}</span>
                    <span className="ml-auto hidden text-right text-[12.5px] text-white/45 sm:block">{t.style}</span>
                    <ArrowRight size={15} className="shrink-0 self-center opacity-50 transition duration-300 group-hover/l:translate-x-1 group-hover/l:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="signup" className="scroll-mt-24 py-16 lg:py-24">
        <div className="container-x">
          <LandingForm form={{ kind: "enquiry", kinds, title: page.formTitle, lead: page.formCopy, programmes: inForm.map((it) => it.title), programmeLabel: "Programme", childLabel: page.band[0] >= 18 ? "Student's name" : undefined, submit: "Submit" }} />
        </div>
      </section>
    </Shell>
  );
}
