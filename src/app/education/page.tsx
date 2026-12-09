import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { educationArticles, glossaryItems } from "@/content/education";
import { buildPageMetadata } from "@/lib/seo";
import { CourseShowcase } from "@/components/CourseShowcase";
import { EducationQuiz } from "@/components/EducationQuiz";

export const metadata: Metadata = buildPageMetadata({
  title: "Education & Forex Master Course",
  description:
    "Beginner-to-intermediate trading education, our $20 lifetime Becoming a Forex Master recorded video course, glossary, and self-check quiz.",
  path: "/education",
  keywords: [
    "Becoming a Forex Master course",
    "$20 lifetime forex course",
    "forex trading education",
    "trading glossary",
  ],
});

export default function EducationPage() {
  const beginner = educationArticles.filter((a) => a.level === "Beginner");
  const intermediate = educationArticles.filter((a) => a.level === "Intermediate");

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">
          Structured Learning
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Trading Education Hub &amp; Master Course
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Practical guides, our international-level recorded video course, and a
          risk-check quiz designed to build mechanical understanding before risking
          capital.
        </p>
      </header>

      {/* Flagship $20 Lifetime Course */}
      <CourseShowcase />

      {/* Beginner Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-5 w-5 text-emerald-500" aria-hidden="true" />
          <h2 className="font-display text-2xl font-semibold text-slate-100">
            Beginner Foundations
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {beginner.map((article) => (
            <article
              key={article.slug}
              className="card-obsidian flex flex-col justify-between rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-medium text-emerald-500">
                    {article.category}
                  </span>
                  <span className="text-slate-400">{article.readingTime}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-slate-100">
                  <Link href={`/education/${article.slug}`} className="hover:text-gold-300">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {article.summary}
                </p>
              </div>
              <Link
                href={`/education/${article.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-500 hover:text-emerald-400"
              >
                Read guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Intermediate Section */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-semibold text-slate-100">
          Intermediate Structure &amp; Psychology
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {intermediate.map((article) => (
            <article
              key={article.slug}
              className="card-obsidian flex flex-col justify-between rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-gold-500/40"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-lg border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 font-medium text-gold-300">
                    {article.category}
                  </span>
                  <span className="text-slate-400">{article.readingTime}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-slate-100">
                  <Link href={`/education/${article.slug}`} className="hover:text-gold-300">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {article.summary}
                </p>
              </div>
              <Link
                href={`/education/${article.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold-300 hover:text-gold-500"
              >
                Read guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Self-Check Quiz */}
      <EducationQuiz />

      {/* Glossary */}
      <section className="card-obsidian space-y-6 rounded-2xl p-6 sm:p-8">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-100">
            Core Trading Glossary
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Essential definitions used across our educational commentary and risk guides.
          </p>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {glossaryItems.map((item) => (
            <div
              key={item.term}
              className="rounded-xl border border-white/10 bg-navy-950 p-4"
            >
              <dt className="font-display text-sm font-semibold text-gold-300">
                {item.term}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {item.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
