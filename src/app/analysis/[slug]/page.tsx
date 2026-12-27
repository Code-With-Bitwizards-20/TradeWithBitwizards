import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, ShieldAlert } from "lucide-react";
import { analysisNotes, getAnalysisBySlug } from "@/content/analysis";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return analysisNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/analysis/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const note = getAnalysisBySlug(slug);
  if (!note) return { title: "Analysis Not Found" };

  return buildPageMetadata({
    title: note.title,
    description: note.summary,
    path: `/analysis/${note.slug}`,
    keywords: [note.instrument, note.timeframe, ...note.tags],
  });
}

async function AnalysisDetailContent({
  params,
}: {
  params: PageProps<"/analysis/[slug]">["params"];
}) {
  const { slug } = await params;
  const note = getAnalysisBySlug(slug);
  if (!note) notFound();

  const related = analysisNotes.filter((n) => n.slug !== note.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    description: note.summary,
    datePublished: note.publishedAt,
    dateModified: note.updatedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.brand.name,
    },
  };

  return (
    <article className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={articleJsonLd} />

      <div>
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-gold-300">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/analysis" className="hover:text-gold-300">
            Market Analysis
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-slate-300">{note.instrument}</span>
        </nav>
        <Link
          href="/analysis"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-300 hover:text-gold-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Market Analysis
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <span className="rounded-lg border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 font-mono text-xs font-medium text-gold-300">
            {note.instrument}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {note.timeframe}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Published {note.publishedAt} · Updated {note.updatedAt}
          </span>
          {note.isIllustrativeExample && (
            <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-xs text-slate-300">
              Illustrative Editorial Example
            </span>
          )}
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          {note.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          {note.summary}
        </p>
      </div>

      <section className="space-y-4 rounded-2xl border border-white/10 bg-navy-900/75 p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          Market Context
        </h2>
        {note.context.map((paragraph, i) => (
          <p key={i} className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          Educational Scenarios &amp; Invalidation
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {note.scenarios.map((scenario) => (
            <div
              key={scenario.label}
              className="rounded-2xl border border-white/10 bg-navy-900/75 p-5"
            >
              <h3 className="font-display text-base font-semibold text-gold-300">
                {scenario.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                <strong className="text-slate-100">Context:</strong>{" "}
                {scenario.condition}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                <strong className="text-slate-200">Invalidation:</strong>{" "}
                {scenario.invalidation}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-emerald-500/25 bg-navy-900/75 p-6">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
          <div>
            <h2 className="font-display text-base font-semibold text-slate-100">
              Instrument Risk Context
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {note.riskContext}
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-white/10 pt-8">
          <h2 className="font-display text-lg font-semibold text-slate-100">
            Related Commentary
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/analysis/${item.slug}`}
                className="rounded-xl border border-white/10 bg-navy-900/60 p-4 transition-colors hover:border-gold-500/40"
              >
                <span className="font-mono text-xs text-gold-300">
                  {item.instrument}
                </span>
                <p className="mt-1 font-display text-sm font-semibold text-slate-100">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function AnalysisDetailPage({
  params,
}: PageProps<"/analysis/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-sm text-slate-400 sm:px-6 lg:px-8">
          Loading market analysis...
        </div>
      }
    >
      <AnalysisDetailContent params={params} />
    </Suspense>
  );
}
