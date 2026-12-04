import type { Metadata } from "next";
import { seo } from "@/content/seo";
import AgePage from "@/components/AgePage";

export const metadata: Metadata = { title: seo["/preschool-classes"].title, description: seo["/preschool-classes"].description, alternates: { canonical: "/preschool-classes" } };

// The layout is shared by the four age pages: see components/AgePage.tsx. The words are in content/programmes.ts.
export default function Page() {
  return <AgePage slug="preschool-classes" />;
}
