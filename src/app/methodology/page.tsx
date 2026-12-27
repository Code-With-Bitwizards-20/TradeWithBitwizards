import { LegalPageLayout } from "@/components/LegalPageLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Content & Performance Methodology",
  description:
    "Standards required before any trading performance statistics or accuracy claims may be published on Trade With BitWizards.",
  path: "/methodology",
  keywords: ["trading methodology", "performance reporting", "signal methodology"],
});

export default function MethodologyPage() {
  return (
    <LegalPageLayout
      title="Content & Performance Methodology"
      lastUpdated="2026-12-10"
      sections={[
        { id: "no-unverified", label: "1. No Unverified Claims" },
        { id: "criteria", label: "2. Verification Criteria" },
      ]}
    >
      <section id="no-unverified" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          1. No Unverified Performance Claims
        </h2>
        <p>
          Trade With BitWizards does not publish headline win-rate or accuracy
          percentages unless backed by a complete, independently verifiable record
          and full methodology disclosure.
        </p>
      </section>

      <section id="criteria" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          2. Mandatory Verification Criteria
        </h2>
        <p>
          If a verified track record is ever enabled in the future, it must disclose
          all of the following:
        </p>
        <ul className="list-disc space-y-1.5 pl-6 text-slate-300">
          <li>Exact measurement period and total number of closed trades</li>
          <li>Clear definitions of win, loss, break-even, and cancelled setups</li>
          <li>Treatment of partial exits and scaling</li>
          <li>Average win, average loss, and realized reward-to-risk ratio</li>
          <li>Spreads, commissions, swaps, and slippage (gross vs. net results)</li>
          <li>Maximum peak-to-trough drawdown</li>
          <li>
            Account type (live, demo, or backtest), broker/platform source, and
            independent verification method
          </li>
        </ul>
      </section>
    </LegalPageLayout>
  );
}
