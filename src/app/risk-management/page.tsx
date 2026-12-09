import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PositionSizeCalculator } from "@/components/PositionSizeCalculator";

export const metadata: Metadata = buildPageMetadata({
  title: "Risk Management & Lot Size Calculator",
  description:
    "Learn leverage mechanics, stop-loss placement, drawdown math, event risk, and use our educational position-size calculator.",
  path: "/risk-management",
  keywords: ["forex position size calculator", "lot size calculator", "trading risk management", "drawdown recovery"],
});

export default function RiskManagementPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
          Capital Preservation
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Risk Management &amp; Position Sizing
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Sound analysis cannot compensate for oversized positions. Understanding
          leverage, drawdown recovery math, and stop-loss limitations is essential
          before placing any live trade.
        </p>
      </header>

      <PositionSizeCalculator />

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-navy-900/75 p-6">
          <h2 className="font-display text-lg font-semibold text-slate-100">
            Stop-Loss Limitations &amp; Slippage
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            Standard stop-loss orders are not guaranteed against market gaps or
            sudden liquidity drops. During major central-bank decisions or weekend
            opens, an order may fill at a worse price than requested (slippage).
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-navy-900/75 p-6">
          <h2 className="font-display text-lg font-semibold text-slate-100">
            Asymmetric Drawdown Recovery
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            Losing 10% of an account requires an 11.1% gain to recover. Losing 50%
            requires a 100% gain just to return to break-even. Keeping per-trade
            risk small protects your ability to recover from inevitable losing runs.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-navy-900/75 p-6">
          <h2 className="font-display text-lg font-semibold text-slate-100">
            Event Risk &amp; Spread Expansion
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            High-impact releases (such as CPI, NFP, and rate announcements) often
            cause spreads to widen sharply. Avoid sizing positions as if normal
            spreads will hold during scheduled news.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-navy-900/75 p-6">
          <h2 className="font-display text-lg font-semibold text-slate-100">
            Correlated Exposure
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            Opening multiple trades that all depend on the US Dollar moving in one
            direction multiplies your effective risk. Track total portfolio exposure,
            not just individual ticket risk.
          </p>
        </div>
      </section>
    </div>
  );
}
