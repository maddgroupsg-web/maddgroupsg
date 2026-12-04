import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { seo } from "@/content/seo";
import { studios } from "@/content/misc";
import PageHero from "@/components/PageHero";
import Carousel from "@/components/Carousel";
import FinalCta from "@/components/home/FinalCta";
import { Button, Reveal } from "@/components/ui";

export const metadata: Metadata = { title: seo["/studios"].title, description: seo["/studios"].description, alternates: { canonical: "/studios" } };
const photos = {
  central: ["/images/studios/central-02.jpg", "/images/studios/central-01.jpg", "/images/studios/central-03.jpg", "/images/studios/central-04.jpg", "/images/studios/central-05.jpg", "/images/studios/central-06.jpg"],
  west: ["/images/studios/west-01.jpg", "/images/studios/west-02.jpg", "/images/studios/west-03.jpg"],
};

// One location: its name, photos of the rooms, then each room for hire with its size, capacity and rates.
function Location({ id, name, rooms, images, alt, tint }: { id: string; name: string; rooms: typeof studios.central.rooms; images: string[]; alt: string; tint?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 lg:py-28 ${tint ? "bg-ink-2" : ""}`}>
      <div className="container-x">
        <Reveal>
          <h2 className="display">{name}</h2>
          <p className="mt-3 text-[14px] text-white/60">{studios.peak}</p>
        </Reveal>
        <Reveal className="mt-9 lg:mt-12"><Carousel images={images} alt={alt} aspect="aspect-[3/2]" slide="basis-[86%] sm:basis-[60%] lg:basis-[44%]" /></Reveal>
        <div className="mt-10 grid gap-2 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {rooms.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.06} className="h-full">
              <div className={`flex h-full flex-col p-7 lg:p-8 ${tint ? "bg-ink-3" : "bg-ink-2"}`}>
                <h3 className="font-display text-[1.55rem] font-semibold tracking-[-0.025em]">{r.name}</h3>
                <dl className="mt-5 space-y-2.5 text-[14.5px]">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5"><dt className="text-white/55">Size</dt><dd className="text-right text-white/90">{r.size}</dd></div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5"><dt className="text-white/55">Standing capacity</dt><dd className="text-white/90">{r.standing}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-white/55">Seating capacity</dt><dd className="text-white/90">{r.seating}</dd></div>
                </dl>
                <div className="mt-7 grid grid-cols-2 gap-4">
                  <div><div className="text-[12.5px] text-white/55">Non-peak rate</div><div className="mt-1 font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-accent">{r.nonPeak}</div></div>
                  <div><div className="text-[12.5px] text-white/55">Peak rate</div><div className="mt-1 font-display text-[1.35rem] font-semibold tracking-[-0.02em]">{r.peak}</div></div>
                </div>
                <div className="mt-auto pt-7"><Button href="/contact" variant="outline" className="w-full">Book this studio</Button></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <Shell>
      <PageHero eyebrow="STUDIO HIRE" title="BOOK A STUDIO" sub={studios.intro} image={photos.central[0]}>
        <Button href="/contact">Book a Studio Now!</Button>
        <Button href="#central" variant="outline">See the studios</Button>
      </PageHero>
      <Location id="central" name={studios.central.h1} rooms={studios.central.rooms} images={photos.central} alt="MADDspace Central studios at GR.ID" />
      <Location id="west" name={studios.west.h1} rooms={studios.west.rooms} images={photos.west} alt="MADDspace Chevrons studios in the West" tint />
      <FinalCta />
    </Shell>
  );
}
