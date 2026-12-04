import type { Metadata } from "next";
import { seo } from "@/content/seo";
import { heroLoops, byId } from "@/content/videos";
import AgePage from "@/components/AgePage";

export const metadata: Metadata = { title: seo["/preteens-teens-classes"].title, description: seo["/preteens-teens-classes"].description, alternates: { canonical: "/preteens-teens-classes" } };

// The layout is shared by the four age pages: see components/AgePage.tsx. The words are in content/programmes.ts.
export default function Page() {
  return <AgePage slug="preteens-teens-classes" video={byId(heroLoops.teens)} />;
}
