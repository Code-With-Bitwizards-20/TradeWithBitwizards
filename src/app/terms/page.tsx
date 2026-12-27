import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Review the terms that apply when using the Trade With BitWizards website, signals channels, and educational trading content.",
  path: "/terms",
  keywords: ["website terms", "terms of use", "trading education terms"],
});

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Use"
      lastUpdated="2026-12-10"
      sections={[
        { id: "acceptance", label: "1. Acceptance of Terms" },
        { id: "payments-access", label: "2. Course & VIP Access Terms" },
        { id: "intellectual-property", label: "3. Intellectual Property" },
        { id: "jurisdiction", label: "4. Jurisdiction Notice" },
      ]}
    >
      <section id="acceptance" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing {siteConfig.brand.name}, you acknowledge that all content is
          educational and informational only and that you are solely responsible for
          any financial or trading decisions you make.
        </p>
      </section>

      <section id="payments-access" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          2. Course &amp; VIP Group Access Terms
        </h2>
        <p>
          Monthly VIP subscriptions ($10 USD / 2,500 PKR) and the $20 lifetime
          Forex course are activated manually after payment verification via
          WhatsApp. Unless required by applicable law, digital access is
          non-refundable once delivered or activated.
        </p>
      </section>

      <section id="intellectual-property" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          3. Intellectual Property
        </h2>
        <p>
          Original articles, course videos, commentary, and site materials
          published by {siteConfig.brand.name} may not be copied, shared, or
          redistributed commercially without prior written permission.
        </p>
      </section>

      <section id="jurisdiction" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          4. Jurisdiction Notice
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
