import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { externalResources } from "@/content/resources";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Resources",
  description:
    "External charting platforms, economic calendars, and primary central-bank references with clear source links.",
  path: "/resources",
  keywords: ["TradingView", "Forex Factory calendar", "economic calendar", "trading resources"],
});

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
          Tools &amp; References
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          External Trading Resources
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Curated external references for charting, economic calendars, and primary
          macro releases. We link directly to official providers rather than
          embedding unauthorized feeds or displaying unverified live prices.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {externalResources.map((item) => (
          <article
            key={item.name}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-navy-900/75 p-6"
          >
            <div>
              <span className="rounded-lg border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 font-mono text-xs text-gold-300">
                {item.category}
              </span>
              <h2 className="mt-4 font-display text-xl font-semibold text-slate-100">
                {item.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
              <p className="mt-3 text-xs text-slate-400">{item.note}</p>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-300 hover:text-gold-500"
              >
                Visit {item.name}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
