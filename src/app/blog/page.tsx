import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { blogPosts } from "@/content/blog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights & Blog",
  description:
    "Essays and reflections on trading process, expectancy, risk discipline, and honest recordkeeping.",
  path: "/blog",
  keywords: ["trading psychology blog", "forex trading process", "reward to risk expectancy"],
});

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
          Insights &amp; Essays
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Trading Process &amp; Discipline Blog
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Long-form reflections on preparation, expectancy, and avoiding common retail
          traps.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-navy-900/75 p-6 transition-colors hover:border-gold-500/35"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-lg border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 font-medium text-gold-300">
                  {post.category}
                </span>
                <span className="text-slate-400">{post.readingTime}</span>
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold text-slate-100">
                <Link href={`/blog/${post.slug}`} className="hover:text-gold-300">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {post.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {post.publishedAt}
              </span>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 font-medium text-gold-300 hover:text-gold-500"
              >
                Read article
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
