// The blog, ported from the previous MADDspace site. content/blog/index.json lists every post (newest first);
// content/blog/posts/<slug>.json holds each post's body as plain HTML. Addresses stay the same: /post/<slug>.
import index from "@/content/blog/index.json";

export type PostMeta = {
  slug: string;
  title: string; // the heading on the post
  seoTitle: string; // the browser title, as it was on the previous site
  description: string;
  date: string; // ISO, first published
  modified: string;
  author: string;
  readTime: string;
  cover: string; // /images/blog/<slug>.webp, or "" when the post has none
  coverW: number;
  coverH: number;
  spotlight: boolean; // in the "Student Spotlight" category
};

export const posts = index as PostMeta[];
export const SPOTLIGHT = { slug: "the-maddspace-talent-spotlight", name: "Student Spotlight" };

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
export async function postBody(slug: string): Promise<string> {
  const m = (await import(`@/content/blog/posts/${slug}.json`)) as { default: { html: string } };
  return m.default.html;
}
export const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Singapore" });
