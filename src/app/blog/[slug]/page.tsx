import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogPosts, getBlogBySlug } from "@/content/blog";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return buildPageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slug}`,
    keywords: [post.category, "trading discipline"],
  });
}

async function BlogDetailContent({
  params,
}: {
  params: PageProps<"/blog/[slug]">["params"];
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
  };

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={articleJsonLd} />

      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-300 hover:text-gold-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Insights &amp; Blog
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span className="rounded-lg border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 font-medium text-gold-300">
            {post.category}
          </span>
          <span>{post.author}</span>
          <span>Published {post.publishedAt}</span>
          <span>Updated {post.updatedAt}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          {post.title}
        </h1>
      </div>

      <div className="space-y-4 rounded-2xl border border-white/10 bg-navy-900/75 p-6 sm:p-8">
        {post.body.map((paragraph, i) => (
          <p key={i} className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}

export default function BlogDetailPage({
  params,
}: PageProps<"/blog/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-16 text-sm text-slate-400 sm:px-6 lg:px-8">
          Loading article...
        </div>
      }
    >
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
