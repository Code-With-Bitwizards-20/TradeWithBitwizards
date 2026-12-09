import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Learn about Trade With BitWizards, our trading journey since 2023, our preparation and journaling approach, and what we offer.",
  path: "/about",
  keywords: ["about Trade With BitWizards", "trading journey since 2023", "forex community"],
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
          About the Brand
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Transparent Trading Journey &amp; Practical Education
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-300">
          {siteConfig.brand.independenceNotice}
        </p>
      </header>

      <section className="rounded-2xl border border-white/10 bg-navy-900/75 p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          Founder Background &amp; Approach
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
          <p>
            Active in the trading community since 2023, the founder brings
            approximately three years of personal trading experience across forex and
            gold markets. In keeping with our transparency standards, this is a
            self-reported biographical background—not proof of past or future
            profitable performance.
          </p>
          <p>
            Our workflow centers on pre-session preparation: mapping higher-timeframe
            market structure, checking scheduled macroeconomic releases, defining
            invalidation before entry, calculating position size from fixed risk, and
            recording outcomes honestly.
          </p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-500/25 bg-navy-900/70 p-6">
          <h2 className="font-display text-lg font-semibold text-emerald-500">
            What Trade With BitWizards Provides
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {[
              "Educational market structure commentary and scenario studies",
              "Beginner-to-intermediate trading and risk-management guides",
              "An educational position-size calculator and study glossary",
              "Transparent documentation of trade-journaling methodology",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-navy-900/70 p-6">
          <h2 className="font-display text-lg font-semibold text-gold-300">
            What We Do Not Provide
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {[
              "Not a licensed broker, regulated investment adviser, or prop firm",
              "No personalized financial advice or buy/sell trade signals",
              "No account management, copy trading, or automated bots",
              "No guaranteed profits, risk-free setups, or unverified win rates",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link
          href="/analysis"
          className="inline-flex min-h-[44px] items-center rounded-xl bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-gold-300"
        >
          Explore Market Analysis
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-gold-500/40"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
