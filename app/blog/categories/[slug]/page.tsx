import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { posts, SPOTLIGHT } from "@/lib/blog";
import BlogList from "@/components/BlogList";
import FinalCta from "@/components/home/FinalCta";

// The one category the previous site had: Student Spotlight. Its address is kept.
export const dynamicParams = false;
export function generateStaticParams() { return [{ slug: SPOTLIGHT.slug }]; }
export const metadata: Metadata = { title: `${SPOTLIGHT.name} | MADDspace`, alternates: { canonical: `/blog/categories/${SPOTLIGHT.slug}` } };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== SPOTLIGHT.slug) notFound();
  const list = posts.filter((p) => p.spotlight);
  return (
    <Shell>
      <section className="pb-20 pt-36 lg:pb-28 lg:pt-44">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h1 className="display display-hero">{SPOTLIGHT.name}</h1>
            <nav aria-label="Blog categories" className="flex gap-6 text-[14px]">
              <Link href="/blog" className="border-b border-transparent pb-1 text-white/60 transition-colors hover:text-white">All posts</Link>
              <span className="border-b border-cyan pb-1 text-white">{SPOTLIGHT.name}</span>
            </nav>
          </div>
          <div className="mt-10 lg:mt-14"><BlogList posts={list} lead={false} /></div>
        </div>
      </section>
      <FinalCta />
    </Shell>
  );
}
