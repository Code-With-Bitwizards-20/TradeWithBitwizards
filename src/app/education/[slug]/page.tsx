import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { educationArticles, getEducationBySlug } from "@/content/education";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return educationArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/education/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getEducationBySlug(slug);
  if (!article) return { title: "Guide Not Found" };

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/education/${article.slug}`,
    keywords: [article.category, article.level, "forex education"],
  });
}

async function EducationDetailContent({
  params,
}: {
  params: PageProps<"/education/[slug]">["params"];
}) {
  const { slug } = await params;
  const article = getEducationBySlug(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.brand.name,
    },
  };

  return (
    <article className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={articleJsonLd} />

      <div>
        <Link
          href="/education"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-500 hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Education Hub
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
          <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-medium text-emerald-500">
            {article.level}
          </span>
          <span className="rounded-lg border border-white/10 bg-navy-900 px-2.5 py-1 text-slate-300">
            {article.category}
          </span>
          <span className="text-slate-400">{article.readingTime}</span>
          <span className="text-slate-400">Updated {article.updatedAt}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          {article.summary}
        </p>
      </div>

      <div className="space-y-6">
        {article.sections.map((section) => (
          <section
            key={section.heading}
            className="space-y-3 rounded-2xl border border-white/10 bg-navy-900/75 p-6 sm:p-8"
          >
            <h2 className="font-display text-xl font-semibold text-slate-100">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {p}
              </p>
            ))}
            {section.exampleNote && (
              <div className="mt-3 rounded-xl border border-gold-500/30 bg-gold-500/10 p-4 text-xs leading-relaxed text-gold-300 sm:text-sm">
                {section.exampleNote}
              </div>
            )}
          </section>
        ))}
      </div>

      <section className="rounded-2xl border border-emerald-500/25 bg-navy-900/75 p-6">
        <h2 className="font-display text-lg font-semibold text-slate-100">
          Key Takeaways
        </h2>
        <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
          {article.keyTakeaways.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

export default function EducationDetailPage({
  params,
}: PageProps<"/education/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-sm text-slate-400 sm:px-6 lg:px-8">
          Loading guide...
        </div>
      }
    >
      <EducationDetailContent params={params} />
    </Suspense>
  );
}
