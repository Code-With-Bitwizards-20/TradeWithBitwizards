import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Use",
  description: "Review the terms that apply when using the Trade With BitWizards website and educational trading content.",
  path: "/terms",
  keywords: ["website terms", "terms of use", "trading education terms"],
});

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms of Use" lastUpdated="2026-12-09">
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing {siteConfig.brand.name}, you acknowledge that all content is
          educational and informational only and that you are solely responsible for
          any financial or trading decisions you make.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          2. Intellectual Property
        </h2>
        <p>
          Original articles, commentary, and site materials published on{" "}
          {siteConfig.brand.name} may not be republished or redistributed as
          commercial signals or advisory products without prior written permission.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          3. Jurisdiction Notice
        </h2>
        <p>
          You are responsible for ensuring that accessing financial educational
          materials or engaging with any third-party trading service complies with
          the laws and regulations of your country of residence.
        </p>
      </section>
    </LegalPageLayout>
  );
}
