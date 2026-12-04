import type { Metadata } from "next";
import InstructorsBand from "@/components/InstructorsBand";
import VideoRow from "@/components/VideoRow";
import Shell from "@/components/Shell";
import { seo } from "@/content/seo";
import { singing } from "@/content/typepages";
import PageHero from "@/components/PageHero";
import { heroLoops, byId } from "@/content/videos";
import { Checks, WhyGrid, TrialBox } from "@/components/Blocks";
import LogoMarquee from "@/components/LogoMarquee";
import Testimonials from "@/components/home/Testimonials";
import FinalCta from "@/components/home/FinalCta";
import Carousel from "@/components/Carousel";
import { Button, Reveal, SectionHeading } from "@/components/ui";
import { PRIVATE_VOCAL_TRIAL_URL, BOOK_TRIAL_URL } from "@/content/site";

export const metadata: Metadata = { title: seo["/singing-classes-singapore"].title, description: seo["/singing-classes-singapore"].description, alternates: { canonical: "/singing-classes-singapore" } };
const gallery = ["/images/classes/age-10-18/age-10-18-01.jpg", "/images/classes/age-6-9/age-6-9-03.jpg", "/images/classes/age-3-5/age-3-5-02.jpg", "/images/classes/age-6-9/age-6-9-01.jpg", "/images/classes/age-10-18/age-10-18-02.jpg", "/images/classes/age-6-9/age-6-9-02.jpg", "/images/classes/dsa/dsa-03.jpg", "/images/classes/age-6-9/age-6-9-07.jpg"];

export default function Page() {
  return (
    <Shell>
      <PageHero eyebrow="VOCAL LESSONS FOR KIDS & TEENS" title={singing.h1} sub={<>{singing.sub}<br /><span className="text-white/70">{singing.intro}</span></>} image={byId(heroLoops.singing).poster} video={byId(heroLoops.singing).loop} tall>
        <Button href={PRIVATE_VOCAL_TRIAL_URL}>BOOK A TRIAL LESSON</Button>
        <Button href="#learn" variant="outline">EXPLORE THE PROGRAMME</Button>
      </PageHero>
      <section className="py-12 bg-ink-2">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <Checks items={singing.checks} className="grid sm:grid-cols-2 gap-x-8" />
          <div className="glass rounded-xl p-5 text-center lg:text-left"><div className="display text-2xl">{singing.trialLine}</div><div className="text-sm text-white/80 mt-1">{singing.trialMeta}</div><div className="text-xs text-accent mt-1">{singing.trialNote}</div></div>
        </div>
      </section>
      <LogoMarquee compact title="FEATURED ON" sub="" />
      <WhyGrid title={singing.whyTitle} items={singing.why} images={[gallery[4], gallery[6], gallery[1]]} />
      <section id="learn" className="py-16 lg:py-24 scroll-mt-20">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal><SectionHeading title={singing.lessonsTitle} sub={singing.lessonsCopy} /><p className="mt-6 font-semibold">Students learn:</p><Checks items={singing.learn} className="mt-2" /><p className="mt-5 text-mute">{singing.lessonsClose}</p></Reveal>
          <Reveal delay={0.1}><Carousel images={gallery} alt="MADDspace singing students" /></Reveal>
        </div>
      </section>
      <Testimonials heading={singing.joinTitle} />
      <VideoRow page="/singing-classes-singapore" />
      <InstructorsBand show="vocal" />
      <TrialBox title={singing.trialBox.title} lead={singing.trialBox.lead} included={singing.trialBox.included} meta={singing.trialMeta} guarantee={singing.trialBox.guarantee} cta="SIGN UP FOR A TRIAL LESSON" url={BOOK_TRIAL_URL} />
      <FinalCta image={gallery[2]} />
    </Shell>
  );
}
