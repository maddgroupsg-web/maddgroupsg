"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PostMeta } from "@/lib/blog";

const STEP = 12;
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Singapore" });

// The list of blog posts: the newest one large across the top, the rest as cards, twelve at a time.
export default function BlogList({ posts, lead = true }: { posts: PostMeta[]; lead?: boolean }) {
  const [shown, setShown] = useState(STEP + (lead ? 1 : 0));
  const first = lead ? posts[0] : null;
  const rest = (lead ? posts.slice(1) : posts).slice(0, shown - (lead ? 1 : 0));
  const more = posts.length - shown;
  return (
    <div>
      {first && (
        <Link href={`/post/${first.slug}`} className="group grid gap-6 border-b border-white/10 pb-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-12 lg:pb-14">
          <div className="relative aspect-[3/2] overflow-hidden bg-ink-3">
            {first.cover && <Image src={first.cover} alt="" fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />}
          </div>
          <div>
            <div className="text-[13px] text-white/55">{fmt(first.date)} · {first.readTime}</div>
            <h2 className="mt-3 font-display text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.03em] group-hover:text-cyan transition-colors">{first.title}</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base">{first.description}</p>
            <span className="mt-5 inline-block text-[14px] font-medium underline decoration-white/40 underline-offset-4 group-hover:decoration-white">Read the post</span>
          </div>
        </Link>
      )}

      <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {rest.map((p) => (
          <Link key={p.slug} href={`/post/${p.slug}`} className="group flex flex-col">
            <div className="relative aspect-[3/2] overflow-hidden bg-ink-3">
              {p.cover && <Image src={p.cover} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />}
            </div>
            <div className="mt-4 text-[12.5px] text-white/55">{fmt(p.date)} · {p.readTime}</div>
            <h2 className="mt-2 font-display text-[1.3rem] font-semibold leading-[1.18] tracking-[-0.02em] transition-colors group-hover:text-cyan">{p.title}</h2>
            <p className="mt-2 line-clamp-3 text-[14.5px] leading-relaxed text-white/65">{p.description}</p>
          </Link>
        ))}
      </div>

      {more > 0 && (
        <div className="mt-12 flex justify-center">
          <button type="button" onClick={() => setShown((n) => n + STEP)} className="btn btn-outline"><span className="btn-label" data-text="Show more posts"><span>Show more posts</span></span></button>
        </div>
      )}
    </div>
  );
}
