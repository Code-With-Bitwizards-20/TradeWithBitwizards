import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PositionSizeCalculator } from "@/components/PositionSizeCalculator";

export const metadata: Metadata = buildPageMetadata({
  title: "Risk Management & Lot Size Calculator",
  description:
    "Learn leverage mechanics, stop-loss placement, drawdown math, event risk, and use our educational position-size calculator.",
  path: "/risk-management",
  keywords: [
    "forex position size calculator",
    "lot size calculator",
    "XAUUSD position size",
    "trading risk management",
    "drawdown recovery",
  ],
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
          leverage, drawdown recovery math, contract specifications, and stop-loss
          limitations is essential before placing any live trade.
        </p>
      </header>

      <PositionSizeCalculator />

      <section className="grid gap-6 md:grid-cols-2">
        {[
          {
            title: "Stop-Loss Limitations & Slippage",
            body: "Standard stop-loss orders are not guaranteed against market gaps or sudden liquidity drops. During major central-bank decisions or weekend opens, an order may fill at a worse price than requested (slippage).",
          },
          {
            title: "Asymmetric Drawdown Recovery",
            body: "Losing 10% of an account requires an 11.1% gain to recover. Losing 50% requires a 100% gain just to return to break-even. Keeping per-trade risk small protects your ability to recover from inevitable losing runs.",
          },
          {
            title: "Event Risk, Spreads & Swaps",
            body: "High-impact releases (such as CPI, NFP, and central-bank announcements) often cause spreads to widen sharply, and holding positions overnight can incur swap/financing costs.",
          },
          {
            title: "Correlated Exposure & Contract Specs",
            body: "Opening multiple trades tied to the US Dollar multiplies effective portfolio exposure. Also verify broker contract sizes—especially between standard FX pairs and Gold (XAU/USD).",
          },
        ].map((card) => (
          <div key={card.title} className="glass-standard rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-slate-100">
              {card.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {card.body}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
