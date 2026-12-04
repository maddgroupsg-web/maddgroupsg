import type { Metadata } from "next";
import { seo } from "@/content/seo";
import AgePage from "@/components/AgePage";

export const metadata: Metadata = { title: seo["/youth-adults"].title, description: seo["/youth-adults"].description, alternates: { canonical: "/youth-adults" } };

// The layout is shared by the four age pages: see components/AgePage.tsx. The words are in content/programmes.ts.
export default function Page() {
  return <AgePage slug="youth-adults" />;
}
