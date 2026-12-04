import LandingVideos from "@/components/landing/LandingVideos";
import { Reveal, SectionHeading } from "@/components/ui";
import { pageVideos } from "@/content/videos";
import { cn } from "@/lib/utils";

// The gliding row of performance videos for one page (see pageVideos in content/videos.ts for which videos).
// A page with no videos of its own shows nothing.
export default function VideoRow({ page, className }: { page: string; className?: string }) {
  const slugs = pageVideos[page];
  if (!slugs?.length) return null;
  return (
    <section id="watch" className={cn("scroll-mt-20 overflow-hidden py-16 lg:py-24", className)}>
      <div className="container-x"><Reveal><SectionHeading align="center" title="Watch our students perform" sub="Click any performance to watch it in full." /></Reveal></div>
      <LandingVideos slugs={slugs} />
    </section>
  );
}
