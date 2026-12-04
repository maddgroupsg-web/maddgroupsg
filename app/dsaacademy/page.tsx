import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { seo } from "@/content/seo";
import { landings } from "@/content/landing";
import LandingHero from "@/components/landing/LandingHero";
import LandingSection from "@/components/landing/Sections";
import FinalCta from "@/components/home/FinalCta";

// The DSA Academy page: the same sections, photos and colours as the DSA ad page (/trial/dsa), which follow
// dsasingapore.com, inside the site's own menu and footer. Edit content/landing.ts to change both.
export const metadata: Metadata = { title: seo["/dsaacademy"].title, description: seo["/dsaacademy"].description, alternates: { canonical: "/dsaacademy" } };
const l = landings.find((x) => x.slug === "dsa")!;

export default function Page() {
  return (
    <Shell>
      <div data-theme={l.theme}>
        <LandingHero l={l} topPad="pt-36" />
        {l.sections.map((s, i) => <LandingSection key={i} s={s} form={l.form} />)}
        <FinalCta image={l.final.image} headline={["Get your child into their dream school", "through their passion in performing arts"]}
          primary={{ label: l.cta.toUpperCase(), href: "#trial" }} secondary={{ label: "EXPLORE DSA SYSTEM", href: "#system" }} />
      </div>
    </Shell>
  );
}
