import Image from "next/image";
import type { Landing } from "@/content/landing";
import { byId } from "@/content/videos";
import { googleProfile } from "@/content/reviews";
import HeroVideo from "@/components/HeroVideo";
import { GoogleG, Stars } from "@/components/GoogleLogo";

const Label = ({ children }: { children: string }) => <span className="btn-label" data-text={children}><span>{children}</span></span>;

// The hero of a landing page: a performance video (or photo) behind the headline, the main button that jumps to
// the form on the page, and the Google rating. Also used by the DSA Academy page.
export default function LandingHero({ l, topPad = "pt-28" }: { l: Landing; topPad?: string }) {
  const v = l.hero.video ? byId(l.hero.video) : null;
  return (
        <section className="relative min-h-[100svh] overflow-hidden bg-ink-2">
          {v ? <HeroVideo loop={v.loop!} poster={v.poster} alt="MADDspace students performing on stage" /> : <Image src={l.hero.image!} alt="MADDspace DSA students performing on stage" fill priority sizes="100vw" className="object-cover" />}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
          <div className={`container-x relative z-10 flex min-h-[100svh] flex-col justify-end ${topPad} pb-12 lg:pb-16`}>
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="animate-[fadeIn_.8s_ease-out]">
                <h1 className="display display-hero max-w-[19ch]">{l.hero.heading}{l.hero.headingAccent && <span className="text-accent-2">{l.hero.headingAccent}</span>}</h1>
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">{l.hero.sub}</p>
                {l.hero.chips && <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-[13.5px] text-white/85">{l.hero.chips.map((c) => <li key={c} className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-accent" />{c}</li>)}</ul>}
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#trial" className="btn btn-primary"><Label>{l.cta}</Label></a>
                  {l.hero.secondary && <a href={l.hero.secondary.href} className="btn btn-outline"><Label>{l.hero.secondary.label}</Label></a>}
                </div>
              </div>
              <a href={googleProfile.mapsUrl} target="_blank" rel="noopener" className="flex w-fit items-center gap-4 lg:mb-2" aria-label="MADDspace on Google">
                <GoogleG size={34} />
                <div>
                  <div className="flex items-center gap-2"><span className="text-3xl font-semibold leading-none tracking-tight">{googleProfile.rating.toFixed(1)}</span><Stars value={googleProfile.rating} size={16} /></div>
                  <div className="mt-1.5 text-[12px] text-white/60">{googleProfile.count} Google reviews</div>
                </div>
              </a>
            </div>
          </div>
        </section>
  );
}
