import type { Metadata } from "next";
import { analysisNotes } from "@/content/analysis";
import { buildPageMetadata } from "@/lib/seo";
import { AnalysisFilterClient } from "@/components/AnalysisFilterClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Market Analysis",
  description:
    "Educational market commentary covering XAU/USD, EUR/USD, DXY structure, macro context, and invalidation scenarios.",
  path: "/analysis",
  keywords: ["XAUUSD analysis", "EURUSD market commentary", "DXY correlation", "forex market structure"],
});

export default function AnalysisPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
          Educational Commentary
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Market Analysis Archive
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Structured market notes exploring context, scenarios, and invalidation
          principles. The entries below are clearly labelled illustrative editorial
          examples—not live market quotes or personalized trade signals.
        </p>
      </header>

      <AnalysisFilterClient notes={analysisNotes} />
    </div>
  );
}
