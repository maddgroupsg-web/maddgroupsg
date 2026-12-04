import type { Metadata } from "next";
import Image from "next/image";
import Shell from "@/components/Shell";
import { seo } from "@/content/seo";
import { about, leader, team } from "@/content/team";
import { Reveal, Button } from "@/components/ui";
import AboutHero from "@/components/AboutHero";
import StoryReveal from "@/components/StoryReveal";
import MissionVision from "@/components/MissionVision";
import LogoMarquee from "@/components/LogoMarquee";
import Carousel from "@/components/Carousel";
import FinalCta from "@/components/home/FinalCta";
import { toSentence } from "@/lib/utils";

export const metadata: Metadata = { title: seo["/about"].title, description: seo["/about"].description, alternates: { canonical: "/about" } };

// About page, in this order: the four brands (hero), who we are, our history, our values, our mission and vision
// (one slider), then the team with John first.
const valuePhotos = ["/images/classes/age-3-5/age-3-5-02.jpg", "/images/classes/age-6-9/age-6-9-03.jpg", "/images/classes/age-10-18/age-10-18-07.jpg", "/images/classes/age-18-35/age-18-35-02.jpg"];
export default function AboutPage() {
  const rest = team.filter((p) => p.group !== "leadership");
  return (
    <Shell>
      <AboutHero />

      {/* Who we are */}
      <section id="who-we-are" className="py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <h2 className="display">Who we are</h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-[17px]">{about.philosophy}</p>
          </Reveal>
          <Reveal delay={0.1}><Carousel images={["/images/about/about-hero.jpg", "/images/about/about-1.jpg", "/images/about/about-2.jpg", "/images/about/about-3.jpg", "/images/about/about-4.jpg"]} alt="Inside MADDspace" aspect="aspect-[4/3]" controls={false} slide="basis-[85%] sm:basis-[70%]" /></Reveal>
        </div>
      </section>

      <StoryReveal />

      {/* Our values: M, A, D, D, each over a photo */}
      <section id="values" className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal><h2 className="display">{toSentence(about.valuesTitle)}</h2></Reveal>
          <div className="mt-10 grid gap-2 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <Reveal key={v.name} delay={i * 0.09} className="h-full">
                <div className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden bg-ink-3 p-7 lg:min-h-[520px] lg:justify-start lg:p-8 lg:pt-44">
                  <Image src={valuePhotos[i]} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/25" />
                  <div className="relative">
                    <div className="font-display text-[4.5rem] font-semibold leading-[0.85] tracking-[-0.05em] text-cyan lg:text-[5.5rem]">{v.letter}</div>
                    <h3 className="mt-5 font-display text-[1.45rem] font-semibold tracking-[-0.025em]">{v.name}</h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-white/80">{v.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our mission and our vision, as one slider */}
      <section id="mission" className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <MissionVision slides={[
              { title: toSentence(about.missionTitle.replace(":", "")), text: about.mission[0], image: "/images/classes/age-6-9/age-6-9-06.jpg" },
              { title: toSentence(about.visionTitle.replace(":", "")), text: about.vision, image: "/images/about/about-hero.jpg" },
            ]} />
          </Reveal>
        </div>
      </section>

      {/* Our team: John first, then everyone else, then the way to the instructors */}
      <section id="anchor1" className="bg-ink-2 py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <h2 className="display">Our team</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base">Meet the people working together to educate, develop and inspire every MADDspace student.</p>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <Reveal>
              <div className="relative aspect-square overflow-hidden bg-ink-3">
                <Image src={leader.image} alt={toSentence(leader.name)} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="font-display text-[clamp(2.2rem,1.5rem+2.6vw,3.75rem)] font-semibold leading-none tracking-[-0.04em]">John Khoo</h3>
              <div className="mt-3 font-display text-lg font-medium tracking-[-0.01em] text-cyan sm:text-xl">CEO, Founder, Vocal Director</div>
              <div className="mt-6 max-w-xl space-y-4 text-[15px] leading-relaxed text-white/75 sm:text-[17px]">
                {leader.bio.map((p) => <p key={p}>{p}</p>)}
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-20 lg:grid-cols-6">
            {rest.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}>
                <figure className="bg-ink-3">
                  <div className="relative aspect-square overflow-hidden">
                    <Image src={p.image} alt={p.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw" className="object-cover" />
                    {p.image.endsWith("blank.jpg") && <div className="absolute inset-0 flex items-center justify-center bg-ink/40 text-[12px] text-white/60">Portrait to follow</div>}
                  </div>
                  <figcaption className="p-4">
                    <div className="font-display text-[15px] font-semibold tracking-[-0.01em]">{p.name}</div>
                    <div className="mt-1 text-[12.5px] leading-snug text-white/60">{p.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 lg:mt-12"><Button href="/instructors">See our instructors</Button></Reveal>
        </div>
      </section>

      <LogoMarquee title="FEATURED ON" />
      <FinalCta />
    </Shell>
  );
}
