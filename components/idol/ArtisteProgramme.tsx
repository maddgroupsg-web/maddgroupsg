import Image from "next/image";
import { Check, Plus } from "lucide-react";
import { artistes as a } from "@/content/artistes";
import { landings } from "@/content/landing";
import { contact } from "@/content/site";
import { Reveal } from "@/components/ui";
import { WhatsAppIcon } from "@/components/Social";
import LandingForm from "@/components/landing/LandingForm";
import AgencyLogos from "@/components/AgencyLogos";

// Not on any page yet: waiting for where the IDOLLAB content goes.
// The 2027 ARTISTE programme, as on artistes.maddspace.com.sg: same words, same dark purple look
// (near-black background, pink eyebrow, white-to-violet gradient on the second half of each heading).
// Corners stay square like the rest of this site.
const form = landings.find((l) => l.slug === "idol-training")!.form;
const pad = "py-16 lg:py-24 scroll-mt-20";
const Label = ({ children }: { children: string }) => <span className="btn-label" data-text={children}><span>{children}</span></span>;

function Intro({ eyebrow, title, sub, center }: { eyebrow: string; title: string[]; sub?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-4xl"}>
      <div className="art-eyebrow">{eyebrow}</div>
      <h2 className="art-h2 mt-3">{title[0]} <span className="art-grad">{title[1]}</span></h2>
      {sub && <p className="mt-5 max-w-3xl text-[1.02rem] leading-relaxed text-[color:var(--art-mute)] sm:text-[1.08rem]">{sub}</p>}
    </Reveal>
  );
}

export default function ArtisteProgramme() {
  return (
    <div className="artiste">
      {/* Not just a class. An artiste journey. */}
      <section id="journey" className={pad} style={{ background: "radial-gradient(ellipse at 84% 0%, #61327955, transparent 45%), radial-gradient(ellipse at 0% 100%, #343d9240, transparent 38%)" }}>
        <div className="container-x">
          <Intro eyebrow={a.journey.eyebrow} title={a.journey.title} sub={a.journey.sub} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {a.journey.steps.map((s, i) => (
              <Reveal key={s.title} className="art-card p-6 sm:p-7">
                <div className="text-[0.8rem] font-black tracking-[0.15em] text-[#d69df8]">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="art-h3 mt-2.5 uppercase">{s.title}</h3>
                <p className="mt-2.5 leading-relaxed text-[color:var(--art-mute)]">{s.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Two groups. One artiste vision. */}
      <section id="groups" className={pad} style={{ background: "var(--art-alt)" }}>
        <div className="container-x">
          <Intro eyebrow={a.groups.eyebrow} title={a.groups.title} sub={a.groups.sub} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {a.groups.items.map((g) => (
              <Reveal key={g.title} className="art-card p-4 pb-7 sm:p-5 sm:pb-8">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#211a2b]"><Image src={g.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
                <div className="px-2 sm:px-3">
                  <h3 className="art-h3 mt-6">{g.title}</h3>
                  <p className="mt-3 leading-relaxed text-[color:var(--art-mute)]">{g.copy}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{g.meta.map((m) => <span key={m} className="border border-[#69547a] bg-[#251a32] px-3 py-1.5 text-[0.76rem] font-bold text-[#ecddf4]">{m}</span>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Train together. Create beyond the classroom. */}
      <section id="labs" className={pad}>
        <div className="container-x">
          <Intro eyebrow={a.labs.eyebrow} title={a.labs.title} sub={a.labs.sub} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {a.labs.items.map((l) => (
              <Reveal key={l.title} className="art-card p-3 pb-6">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#211a2b]"><Image src={l.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" /></div>
                <h3 className="art-h3 mt-5 px-2.5">{l.title}</h3>
                <p className="mt-2.5 px-2.5 text-[0.95rem] leading-relaxed text-[color:var(--art-mute)]">{l.copy}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[0.77rem] text-[#bdb0c5]">{a.labs.note}</p>
        </div>
      </section>

      {/* Your talent. Your way to grow. */}
      <section id="packages" className={pad} style={{ background: "var(--art-alt)" }}>
        <div className="container-x">
          <Intro eyebrow={a.packages.eyebrow} title={a.packages.title} sub={a.packages.sub} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {a.packages.items.map((p, i) => (
              <Reveal key={p.name} className={`flex flex-col border p-6 sm:p-8 ${i === 1 ? "border-[#e18aca] bg-[linear-gradient(140deg,#2d1b37,#17121f)] shadow-[0_0_0_1px_#b96bab55]" : "border-[#655077] bg-[#17111f]"}`}>
                <div className="art-eyebrow">{p.tag}</div>
                <h3 className="art-h3 mt-2 !text-[1.6rem]">{p.name}</h3>
                <div className="mt-3 flex items-baseline gap-2"><span className="text-[clamp(2.3rem,4vw,3.6rem)] font-black leading-none tracking-[-0.05em]">{p.price}</span><span className="text-[0.9rem] font-semibold text-[color:var(--art-mute)]">{p.per}</span></div>
                <p className="mt-4 leading-relaxed text-[color:var(--art-mute)]">{p.copy}</p>
                <ul className="mt-5 flex-1 space-y-2.5 text-[0.97rem] text-[#e3d9e9]">{p.points.map((x) => <li key={x} className="flex gap-3"><Check size={16} className="mt-1 shrink-0 text-[#e96cba]" />{x}</li>)}</ul>
                <div className="mt-6 text-[0.86rem] font-bold text-white">{p.billed}</div>
                <a href="#enquire" className={`btn mt-4 ${i === 1 ? "btn-primary" : "btn-outline"}`}><Label>{`Enquire about ${p.name}`}</Label></a>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[0.77rem] text-[#bdb0c5]">{a.packages.note}</p>
        </div>
      </section>

      {/* From our studio. To new possibilities. */}
      <section className="border-y border-[#5e4d77] py-10 lg:py-12" style={{ background: "linear-gradient(95deg, #21152b, #30213f, #1d244b)" }} aria-label={a.agencies.sub}>
        <div className="container-x">
          <div className="art-eyebrow">{a.agencies.eyebrow}</div>
          <h3 className="art-h3 mt-2 !text-[clamp(1.4rem,1rem+1.4vw,2rem)]">{a.agencies.title}</h3>
          <p className="mt-1.5 text-[color:var(--art-mute)]">{a.agencies.sub}</p>
        </div>
        <div className="mt-7"><AgencyLogos /></div>
        <p className="container-x mt-6 text-[0.77rem] text-[#bdb0c5]">{a.agencies.note}</p>
      </section>

      {/* Your next stage could be anywhere. */}
      <section className={pad} style={{ background: "var(--art-alt)" }}>
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <Reveal>
            <div className="art-eyebrow">{a.nextStage.eyebrow}</div>
            <h2 className="art-h2 mt-3">{a.nextStage.title[0]} <span className="art-grad">{a.nextStage.title[1]}</span></h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-[color:var(--art-mute)] sm:text-[1.08rem]">{a.nextStage.copy}</p>
            <a href="#enquire" className="btn btn-primary mt-7"><Label>{a.nextStage.cta}</Label></a>
          </Reveal>
          <Reveal x={24} y={0}><div className="relative aspect-[4/3] overflow-hidden bg-[#211a2b]"><Image src={a.nextStage.image} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div></Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={pad}>
        <div className="container-x">
          <Intro eyebrow={a.faq.eyebrow} title={a.faq.title} />
          <div className="mt-8 border-t border-[#4a3a56]">
            {a.faq.items.map((f, i) => (
              <details key={f.q} open={i === 0} className="border-b border-[#4a3a56] px-1 py-5">
                <summary className="flex items-center justify-between gap-4 text-[1.02rem] font-extrabold">{f.q}<Plus size={18} className="art-plus shrink-0 text-[#df8dd6] transition-transform" /></summary>
                <p className="mt-3 max-w-4xl leading-relaxed text-[color:var(--art-mute)]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Your artiste journey starts here: the call to action and the form */}
      <section id="enquire" className={pad} style={{ background: "radial-gradient(ellipse at center top, #56316d66, transparent 62%), #0b0711" }}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <div className="art-eyebrow">{a.cta.eyebrow}</div>
            <h2 className="art-h2 mt-3">{a.cta.title[0]} <span className="art-grad">{a.cta.title[1]}</span></h2>
            <p className="mx-auto mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-[color:var(--art-mute)] sm:text-[1.08rem]">{a.cta.copy}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="#enquire-form" className="btn btn-primary"><Label>{form.submit}</Label></a>
              <a href={`https://wa.me/${contact.whatsappIntl}`} target="_blank" rel="noopener" className="btn btn-outline"><WhatsAppIcon size={16} /><Label>{a.cta.whatsapp}</Label></a>
            </div>
          </Reveal>
          <Reveal className="mt-12 scroll-mt-24" delay={0.1}><div id="enquire-form" className="scroll-mt-24 bg-[color:var(--art-panel)]"><LandingForm form={{ ...form, title: "Register your interest", lead: "Leave your details and our team will contact you about the 2027 ARTISTE intake.", included: ["2-hour weekly group experience", "Four seasonal LABs", "Trainee portfolio & evaluations"] }} /></div></Reveal>
        </div>
      </section>
    </div>
  );
}
