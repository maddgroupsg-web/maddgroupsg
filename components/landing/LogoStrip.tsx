import Image from "next/image";
import { Reveal, SectionHeading } from "@/components/ui";
import AgencyLogos from "@/components/AgencyLogos";

// Schools MADDspace students have entered through DSA (logos from dsasingapore.com).
const schools = [
  { src: "/images/dsa-schools/sota.png", name: "School of the Arts Singapore", w: 360, h: 206 },
  { src: "/images/dsa-schools/national-junior-college.png", name: "National Junior College", w: 340, h: 276 },
  { src: "/images/dsa-schools/anglo-chinese-school.png", name: "Anglo-Chinese School", w: 336, h: 323 },
  { src: "/images/dsa-schools/river-valley-high.png", name: "River Valley High School", w: 336, h: 328 },
  { src: "/images/dsa-schools/crescent-girls.png", name: "Crescent Girls' School", w: 336, h: 336 },
  { src: "/images/dsa-schools/temasek-junior-college.png", name: "Temasek Junior College", w: 336, h: 322 },
  { src: "/images/dsa-schools/school-crest-1963.png", name: "School crest", w: 320, h: 336 },
  { src: "/images/dsa-schools/st-margarets.png", name: "St. Margaret's", w: 320, h: 336 },
];

// A heading over a row that keeps moving. It never stops; the list is repeated so the loop is seamless.
export default function LogoStrip({ kind, title, note }: { kind: "schools" | "agencies"; title: string; note?: string }) {
  return (
    <section className="pt-14 pb-10 lg:pt-20 lg:pb-14" aria-label={title}>
      <div className="container-x"><Reveal><SectionHeading align="center" title={title} /></Reveal></div>
      <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        {kind === "schools" ? (
          <div className="marquee-track" style={{ animationDuration: "40s" }}>
            {[...schools, ...schools, ...schools, ...schools].map((l, i) => (
              <div key={i} className="mr-4 flex h-28 w-28 shrink-0 items-center justify-center bg-white p-3 sm:h-32 sm:w-32 lg:mr-6 lg:h-36 lg:w-36 lg:p-4" aria-hidden={i >= schools.length || undefined}>
                <Image src={l.src} alt={i < schools.length ? l.name : ""} width={l.w} height={l.h} className="max-h-full w-auto object-contain" />
              </div>
            ))}
          </div>
        ) : (
          <AgencyLogos />
        )}
      </div>
      {note && <p className="container-x mt-8 text-center text-[12.5px] text-white/45">{note}</p>}
    </section>
  );
}
