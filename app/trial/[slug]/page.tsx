import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { landings } from "@/content/landing";
import { contact } from "@/content/site";
import { WhatsAppIcon } from "@/components/Social";
import LandingSection from "@/components/landing/Sections";
import LandingHero from "@/components/landing/LandingHero";
import Preloader from "@/components/Preloader";

// Ad landing pages: /trial/singing, /trial/dance, /trial/idol-training, /trial/dsa.
// Each has its own short menu and one job: get the visitor to the form. They are kept out of search results.
export const dynamicParams = false;
export function generateStaticParams() { return landings.map((l) => ({ slug: l.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const l = landings.find((x) => x.slug === slug); if (!l) return {};
  return { title: { absolute: l.title }, description: l.description, robots: { index: false, follow: true }, alternates: { canonical: l.canonical } };
}

const Label = ({ children }: { children: string }) => <span className="btn-label" data-text={children}><span>{children}</span></span>;

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug);
  if (!l) notFound();
  return (
    <div data-theme={l.theme} className="min-h-screen bg-ink text-white">
      <Preloader />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-ink/80 backdrop-blur-xl animate-[navIn_.7s_cubic-bezier(.22,1,.36,1)_both]">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link href="/" aria-label="MADDspace"><Image src="/images/brand/maddspace-logo.png" alt="MADDspace" width={738} height={738} className="h-10 w-auto" priority /></Link>
          <nav className="hidden gap-7 text-[13px] font-medium text-white/75 lg:flex">{l.nav.map((n) => <a key={n.href} href={n.href} className="hover:text-white">{n.label}</a>)}</nav>
          <a href="#trial" className="btn btn-primary !px-4 !py-2.5 text-[13px]"><Label>{l.cta}</Label></a>
        </div>
      </header>

      <LandingHero l={l} />

      {l.sections.map((s, i) => <LandingSection key={i} s={s} form={l.form} />)}

      {/* Final call to action */}
      <section className="relative overflow-hidden">
        <Image src={l.final.image} alt="" fill sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/55 to-ink" />
        <div className="container-x relative py-24 text-center lg:py-32">
          <h2 className="display display-hero mx-auto max-w-[22ch]">{l.final.heading}</h2>
          {l.final.sub && <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-base">{l.final.sub}</p>}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#trial" className="btn btn-primary"><Label>{l.cta}</Label></a>
            <a href={`https://wa.me/${contact.whatsappIntl}`} target="_blank" rel="noopener" className="btn btn-outline"><WhatsAppIcon size={16} /><Label>Speak to us</Label></a>
          </div>
        </div>
      </section>
      <footer className="py-6 text-center text-[12px] text-white/50">© 2026 MADDspace. All Rights Reserved. · <Link href="/" className="hover:text-white">maddspace.com.sg</Link> · <a href={`https://wa.me/${contact.whatsappIntl}`} className="hover:text-white">WhatsApp {contact.whatsapp}</a></footer>
    </div>
  );
}
