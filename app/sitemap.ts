import type { MetadataRoute } from "next";
import { seo } from "@/content/seo";
import { posts, SPOTLIGHT } from "@/lib/blog";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.maddspace.com.sg";
  const pages: MetadataRoute.Sitemap = Object.keys(seo).map((p) => ({ url: base + (p === "/" ? "" : p), lastModified: new Date(), changeFrequency: p === "/" ? "weekly" : "monthly", priority: p === "/" ? 1 : 0.7 }));
  const blog: MetadataRoute.Sitemap = posts.map((p) => ({ url: `${base}/post/${p.slug}`, lastModified: new Date(p.modified || p.date), changeFrequency: "yearly", priority: 0.5 }));
  return [...pages, { url: `${base}/blog/categories/${SPOTLIGHT.slug}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 }, ...blog];
}
