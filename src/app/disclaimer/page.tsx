import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "General Disclaimer",
  description:
    "Educational and informational disclaimer for Trade With BitWizards.",
  path: "/disclaimer",
  keywords: ["trading disclaimer", "financial advice disclaimer", "forex education"],
});

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="General Disclaimer"
      lastUpdated="2026-12-10"
      sections={[
        { id: "educational", label: "1. Educational Purpose" },
        { id: "not-advice", label: "2. Not Regulated Advice" },
        { id: "brand-separation", label: "3. Brand Independence" },
      ]}
    >
      <section id="educational" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          1. Educational &amp; Informational Purpose Only
        </h2>
        <p>
          All content published on {siteConfig.brand.name}—including market
          commentary, signal ideas, scenario studies, educational courses, glossary
          definitions, and the position-size calculator—is provided strictly for
          general informational and educational purposes.
        </p>
      </section>

      <section id="not-advice" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          2. Not Financial, Investment, Legal, or Tax Advice
        </h2>
        <p>
          {siteConfig.disclosures.notRegulatedNotice} Nothing on this website
          constitutes personalized investment advice, a guarantee of performance,
          or an offer or solicitation in any jurisdiction where such activity would
          be unlawful.
        </p>
      </section>

      <section id="brand-separation" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          3. Brand Independence
        </h2>
        <p>{siteConfig.brand.independenceNotice}</p>
      </section>
    </LegalPageLayout>
  );
}
