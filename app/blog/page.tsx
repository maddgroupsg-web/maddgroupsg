import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/Shell";
import { seo } from "@/content/seo";
import { posts, SPOTLIGHT } from "@/lib/blog";
import BlogList from "@/components/BlogList";
import FinalCta from "@/components/home/FinalCta";

export const metadata: Metadata = { title: seo["/blog"].title, description: seo["/blog"].description, alternates: { canonical: "/blog" } };

// Every post from the previous site, newest first.
export default function Page() {
  return (
    <Shell>
      <section className="pb-20 pt-36 lg:pb-28 lg:pt-44">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h1 className="display display-hero">Blog</h1>
            <nav aria-label="Blog categories" className="flex gap-6 text-[14px]">
              <span className="border-b border-cyan pb-1 text-white">All posts</span>
              <Link href={`/blog/categories/${SPOTLIGHT.slug}`} className="border-b border-transparent pb-1 text-white/60 transition-colors hover:text-white">{SPOTLIGHT.name}</Link>
            </nav>
          </div>
          <div className="mt-10 lg:mt-14"><BlogList posts={posts} /></div>
        </div>
      </section>
      <FinalCta />
    </Shell>
  );
}
