import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Shell from "@/components/Shell";
import { posts, postBySlug, postBody, formatDate } from "@/lib/blog";
import FinalCta from "@/components/home/FinalCta";

// One blog post, at the same address it had on the previous site (/post/<slug>), with the same title,
// description and words.
export const dynamicParams = false;
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return {
    title: { absolute: p.seoTitle },
    description: p.description,
    alternates: { canonical: `/post/${p.slug}` },
    openGraph: { type: "article", title: p.seoTitle, description: p.description, publishedTime: p.date, modifiedTime: p.modified, authors: [p.author], images: p.cover ? [{ url: p.cover, width: p.coverW, height: p.coverH }] : undefined },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const html = await postBody(slug);
  const i = posts.indexOf(p);
  const more = [...posts.slice(i + 1), ...posts.slice(0, i)].slice(0, 3);
  const ld = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.modified,
    author: { "@type": "Person", name: p.author }, publisher: { "@type": "Organization", name: "MADDspace" },
    mainEntityOfPage: `https://www.maddspace.com.sg/post/${p.slug}`, ...(p.cover ? { image: `https://www.maddspace.com.sg${p.cover}` } : {}),
  };
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <article className="pb-20 pt-32 lg:pb-28 lg:pt-40">
        <div className="mx-auto w-full max-w-[820px] px-4 sm:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[13.5px] text-white/60 transition-colors hover:text-white"><ArrowLeft size={15} /> All posts</Link>
          <h1 className="mt-6 font-display text-[clamp(2rem,1.4rem+2.6vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{p.title}</h1>
          <div className="mt-5 text-[14px] text-white/60">{p.author} · {formatDate(p.date)} · {p.readTime}</div>
        </div>
        {p.cover && (
          <div className="mx-auto mt-9 w-full max-w-[1040px] px-4 sm:px-8 lg:mt-12">
            <div className="relative overflow-hidden bg-ink-3" style={{ aspectRatio: `${p.coverW} / ${p.coverH}` }}>
              <Image src={p.cover} alt={p.title} fill priority sizes="(max-width: 1040px) 100vw, 1040px" className="object-cover" />
            </div>
          </div>
        )}
        {/* the body is the post's own words and pictures, cleaned to plain tags when it was ported */}
        <div className="post-body mx-auto mt-10 w-full max-w-[820px] px-4 sm:px-8 lg:mt-14" dangerouslySetInnerHTML={{ __html: html }} />
      </article>

      <section className="border-t border-white/10 bg-ink-2 py-16 lg:py-24">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display">More posts</h2>
            <Link href="/blog" className="text-[14px] font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white">See all posts</Link>
          </div>
          <div className="mt-9 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => (
              <Link key={m.slug} href={`/post/${m.slug}`} className="group flex flex-col">
                <div className="relative aspect-[3/2] overflow-hidden bg-ink-3">
                  {m.cover && <Image src={m.cover} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />}
                </div>
                <div className="mt-4 text-[12.5px] text-white/55">{formatDate(m.date)} · {m.readTime}</div>
                <h3 className="mt-2 font-display text-[1.3rem] font-semibold leading-[1.18] tracking-[-0.02em] transition-colors group-hover:text-cyan">{m.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </Shell>
  );
}
