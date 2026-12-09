import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Read how Trade With BitWizards handles information when you visit the website or contact the team.",
  path: "/privacy-policy",
  keywords: ["privacy policy", "personal information", "data privacy"],
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="2026-12-09">
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          1. Data Collection Overview
        </h2>
        <p>
          This website currently operates as an informational and educational
          publication without user accounts, payment processing, or active
          marketing trackers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          2. Direct Communications
        </h2>
        <p>
          If you contact us via email ({siteConfig.contact.email}) or WhatsApp (
          {siteConfig.contact.phoneDisplay}), your message and contact details are
          used solely to respond to your inquiry.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          3. Third-Party Links
        </h2>
        <p>
          External links (such as charting tools, economic calendars, or WhatsApp)
          are governed by the privacy policies of those respective third parties.
        </p>
      </section>
    </LegalPageLayout>
  );
}
