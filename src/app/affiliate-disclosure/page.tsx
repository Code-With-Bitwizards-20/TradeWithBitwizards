import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Affiliate Disclosure",
  description:
    "Information regarding Exness and XM partner links, codes, and country eligibility on Trade With BitWizards.",
  path: "/affiliate-disclosure",
  keywords: [
    "Exness affiliate disclosure",
    "XM affiliate disclosure",
    "broker partnerships",
  ],
});

export default function AffiliateDisclosurePage() {
  return (
    <LegalPageLayout
      title="Affiliate Disclosure"
      lastUpdated="2026-12-10"
      sections={[
        { id: "partners", label: "1. Exness & XM Relationships" },
        { id: "eligibility", label: "2. Eligibility & Alternatives" },
      ]}
    >
      <section id="partners" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          1. Partner Relationships (Exness &amp; XM)
        </h2>
        <p>
          Trade With BitWizards participates in introducing-broker / partner
          programs with Exness (partner code{" "}
          <code className="text-gold-300">
            {siteConfig.partners.exness.partnerCode}
          </code>
          ) and XM (partner code{" "}
          <code className="text-gold-300">{siteConfig.partners.xm.partnerCode}</code>
          ).
        </p>
      </section>

      <section id="eligibility" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          2. Local Eligibility &amp; Alternative Access
        </h2>
        <p>
          Broker availability and partner registration vary by country and local
          regulations. Visitors should always verify whether any third-party broker
          is permitted in their jurisdiction before opening an account.
        </p>
        <p>
          Clients are never obligated to use our partner links or codes; an
          independent monthly subscription option ($10 USD / 2,500 PKR) is also
          available on the Signals &amp; VIP page.
        </p>
      </section>
    </LegalPageLayout>
  );
}
