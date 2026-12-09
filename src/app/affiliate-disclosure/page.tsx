import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Affiliate Disclosure",
  description:
    "Information regarding Exness and XM partner links and codes on Trade With BitWizards.",
  path: "/affiliate-disclosure",
  keywords: ["Exness affiliate disclosure", "XM affiliate disclosure", "broker partnerships"],
});

export default function AffiliateDisclosurePage() {
  return (
    <LegalPageLayout title="Affiliate Disclosure" lastUpdated="2026-12-09">
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          1. Partner Relationships (Exness &amp; XM)
        </h2>
        <p>
          Trade With BitWizards participates in introducing-broker / partner
          programs with Exness (partner code{" "}
          <code className="text-gold-300">{siteConfig.partners.exness.partnerCode}</code>)
          and XM (partner code{" "}
          <code className="text-gold-300">{siteConfig.partners.xm.partnerCode}</code>).
        </p>
        <p>
          Clients are never obligated to use our partner links or codes; an
          independent monthly subscription option is also available on the{" "}
          Signals &amp; VIP page.
        </p>
      </section>
    </LegalPageLayout>
  );
}
