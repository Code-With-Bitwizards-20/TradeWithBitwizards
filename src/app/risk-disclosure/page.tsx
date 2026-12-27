import { LegalPageLayout } from "@/components/LegalPageLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Risk Disclosure",
  description: "High-risk warning for leveraged forex and CFD trading.",
  path: "/risk-disclosure",
  keywords: ["forex trading risk", "CFD risk disclosure", "leverage risk"],
});

export default function RiskDisclosurePage() {
  return (
    <LegalPageLayout
      title="Risk Disclosure"
      lastUpdated="2026-12-10"
      sections={[
        { id: "leveraged-risk", label: "1. Leveraged Trading Risk" },
        { id: "volatility", label: "2. Volatility & Slippage" },
        { id: "no-guarantees", label: "3. No Guaranteed Outcomes" },
      ]}
    >
      <section id="leveraged-risk" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          1. High Risk of Leveraged Trading
        </h2>
        <p>
          Trading foreign exchange (forex), contracts for difference (CFDs),
          commodities such as gold (XAU/USD), and other leveraged financial
          instruments carries a high level of risk and may not be suitable for all
          investors. Leverage magnifies both potential profits and potential losses.
          You may sustain a loss of some or all of the capital you place at risk.
        </p>
      </section>

      <section id="volatility" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          2. Market Volatility, Slippage, and Stop-Loss Limitations
        </h2>
        <p>
          Rapid price movements, overnight gaps, and macroeconomic news announcements
          can cause spreads to widen and orders—including stop-loss orders—to be
          executed at prices significantly different from the requested level.
        </p>
      </section>

      <section id="no-guarantees" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          3. No Guarantee of Outcomes
        </h2>
        <p>
          Past performance, illustrative chart studies, market commentary, signals,
          or educational courses are not indicative of future results. Never trade
          with money you cannot afford to lose.
        </p>
      </section>
    </LegalPageLayout>
  );
}
