import type { Metadata } from "next";
import { seo } from "@/content/seo";
import { heroLoops, byId } from "@/content/videos";
import AgePage from "@/components/AgePage";

export const metadata: Metadata = { title: seo["/junior-kids"].title, description: seo["/junior-kids"].description, alternates: { canonical: "/junior-kids" } };

// The layout is shared by the four age pages: see components/AgePage.tsx. The words are in content/programmes.ts.
export default function Page() {
  return <AgePage slug="junior-kids" video={byId(heroLoops.junior)} />;
}
