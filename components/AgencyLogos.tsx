import Image from "next/image";
import { artistes } from "@/content/artistes";

// Entertainment companies students have had opportunities to audition for: their logos on white tiles,
// moving in a row that never stops (as on artistes.maddspace.com.sg). The list repeats so the loop is seamless.
export default function AgencyLogos() {
  const logos = artistes.agencies.logos;
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className="marquee-track items-center" style={{ animationDuration: "38s" }}>
        {[0, 1, 2, 3].flatMap((r) => logos.map((l) => (
          <div key={`${r}-${l.name}`} className="mr-4 flex h-[84px] w-[168px] shrink-0 items-center justify-center border border-[#e9e6ee] bg-white p-[17px] shadow-[0_9px_25px_#0003] lg:mr-5 lg:h-[104px] lg:w-[214px] lg:p-[22px]" aria-hidden={r > 0 || undefined}>
            <Image src={l.src} alt={r === 0 ? `${l.name} logo` : ""} width={l.w} height={l.h} unoptimized loading="eager" className="h-auto max-h-[46px] w-auto max-w-full object-contain lg:max-h-[60px]" />
          </div>
        )))}
      </div>
    </div>
  );
}
