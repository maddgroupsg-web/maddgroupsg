import { Suspense } from "react";
import InstructorCarousel from "@/components/InstructorCarousel";
import { Button, Reveal, SectionHeading } from "@/components/ui";
import { cn } from "@/lib/utils";

// The instructor carousel as a section of a page. A dance page shows the dance instructors, a singing page the
// vocal instructors; pages that cover both get the Vocal / Dance switch.
// The heading is built from MADDspace's own words about its instructors ("experienced", "dedicated") and the
// line is from the Instructors page, unless the page has its own.
export default function InstructorsBand({ show = "both", title = `Our experienced and dedicated ${show === "both" ? "" : show + " "}instructors`, sub = "Individual guidance. Real performance insight.", bookHref, className = "bg-ink-2" }: {
  show?: "vocal" | "dance" | "both"; title?: string; sub?: string; bookHref?: string; className?: string;
}) {
  return (
    <section id="instructors" className={cn("scroll-mt-20 overflow-hidden py-16 lg:py-24", className)}>
      <div className="container-x"><Reveal><SectionHeading align="center" title={title} sub={sub} /></Reveal></div>
      <div className="mt-10"><Suspense fallback={null}><InstructorCarousel initial={show === "dance" ? "dance" : "vocal"} only={show !== "both"} bookHref={bookHref} /></Suspense></div>
      <div className="container-x mt-8 text-center"><Button href={show === "both" ? "/instructors" : `/instructors?d=${show}`} variant="ghost">MEET ALL INSTRUCTORS</Button></div>
    </section>
  );
}
