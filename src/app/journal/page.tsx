import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, FileSpreadsheet, Info, Milestone } from "lucide-react";
import { journalEntries } from "@/content/journal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Trading Journey & Journal",
  description:
    "Our trading journey in the trading community since 2023 and our transparent trading journal methodology.",
  path: "/journal",
  keywords: ["trading journey 2023", "forex trading journal", "transparent trade recordkeeping"],
});

const journeyMilestones = [
  {
    year: "2023",
    title: "Entered the Trading Community",
    description:
      "Started actively participating in the forex and gold trading community in 2023—studying market structure, session liquidity, and foundational risk management.",
  },
  {
    year: "2024",
    title: "Structured Process & Journaling",
    description:
      "Shifted focus from reactive intraday setups to higher-timeframe preparation, pre-defined invalidation levels, and consistent post-trade review.",
  },
  {
    year: "2025 – 2026",
    title: "Trade With BitWizards Community",
    description:
      "Launched Trade With BitWizards as an independent space to share market commentary, forex & gold signals, broker setup guides, and risk-first trader education.",
  },
];

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
          Since 2023 · Transparent Recordkeeping
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Trading Journey &amp; Journal
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          We have been active in the trading community since{" "}
          <strong className="text-gold-300">2023</strong>, building a disciplined
          approach centered on higher-timeframe context, capital preservation, and
          honest recordkeeping.
        </p>
      </header>

      {/* Trading Journey Since 2023 */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Milestone className="h-5 w-5 text-gold-300" aria-hidden="true" />
          <h2 className="font-display text-2xl font-semibold text-slate-100">
            Our Trading Journey (2023 – Present)
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {journeyMilestones.map((item) => (
            <div
              key={item.year}
              className="card-obsidian rounded-2xl p-6"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/35 bg-gold-500/10 px-3 py-1 font-mono text-xs font-semibold text-gold-300">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {item.year}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-slate-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Published Trade Records */}
      {journalEntries.length === 0 ? (
        <section className="card-obsidian rounded-2xl p-8 sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-500/30 bg-gold-500/10 text-gold-300">
              <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-slate-100">
                Trade Log Archive (Pre-Publication)
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                We do not generate fictional trades or omit losing positions to
                create a misleading track record. Individual trade entries will be
                published here only with complete verification source, spreads,
                commissions, and drawdown context.
              </p>

              <div className="rounded-xl border border-white/10 bg-navy-950 p-5">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  <Info className="h-4 w-4" aria-hidden="true" />
                  Required Fields for Every Published Trade
                </p>
                <ul className="mt-3 grid gap-2 text-xs text-slate-400 sm:grid-cols-2">
                  <li>• Date &amp; instrument</li>
                  <li>• Verification / account source status</li>
                  <li>• Defined risk (%) &amp; stop-loss context</li>
                  <li>• Exit &amp; outcome (gross and net after fees)</li>
                  <li>• Spreads, commissions &amp; slippage notes</li>
                  <li>• Drawdown &amp; sample-period context</li>
                </ul>
              </div>

              <div className="pt-2">
                <Link
                  href="/methodology"
                  className="text-sm font-medium text-gold-300 underline decoration-gold-500/40 underline-offset-4 hover:text-gold-500"
                >
                  Read our Content &amp; Performance Methodology
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-navy-900/80">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-navy-950 text-xs uppercase text-slate-400">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Instrument</th>
                <th className="px-4 py-3">Direction</th>
                <th className="px-4 py-3">Risk %</th>
                <th className="px-4 py-3">Outcome (R)</th>
                <th className="px-4 py-3">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              {journalEntries.map((entry) => (
                <tr key={entry.id}>
                  <td className="px-4 py-3 font-mono text-xs">{entry.date}</td>
                  <td className="px-4 py-3 font-medium text-slate-100">
                    {entry.instrument}
                  </td>
                  <td className="px-4 py-3">{entry.direction}</td>
                  <td className="px-4 py-3 font-mono">{entry.riskPercent}%</td>
                  <td className="px-4 py-3 font-mono">{entry.outcomeR}R</td>
                  <td className="px-4 py-3 text-xs">{entry.verificationStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
