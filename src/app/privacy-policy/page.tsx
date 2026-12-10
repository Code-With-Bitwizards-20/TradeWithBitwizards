import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Trade With BitWizards, including EmailJS contact form processing, data usage, and retention.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="2026-12-10"
      sections={[
        { id: "overview", label: "1. Data Collection Overview" },
        { id: "emailjs", label: "2. Contact Form & EmailJS" },
        { id: "direct", label: "3. Direct Communications" },
        { id: "retention", label: "4. Retention & Deletion" },
        { id: "third-party", label: "5. Third-Party Links" },
      ]}
    >
      <section id="overview" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          1. Data Collection Overview
        </h2>
        <p>
          This website operates as an informational, educational, and market-analysis
          publication without user accounts or on-site payment card processing.
        </p>
      </section>

      <section id="emailjs" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          2. Contact Form &amp; EmailJS Processing
        </h2>
        <p>
          When you submit the website contact form on our Contact page, we collect
          the information you provide: your name, email address, inquiry topic,
          message content, submission timestamp, and source page.
        </p>
        <p>
          This information is transmitted through{" "}
          <strong className="text-slate-100">EmailJS</strong> (a third-party email
          delivery processor) directly to our inbox ({siteConfig.contact.email})
          solely for the purpose of reading and responding to your inquiry. Do not
          submit passwords, broker login credentials, or sensitive financial
          account credentials through the contact form.
        </p>
      </section>

      <section id="direct" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          3. Direct Communications
        </h2>
        <p>
          If you contact us directly via email ({siteConfig.contact.email}) or
          WhatsApp ({siteConfig.contact.phoneDisplay}), your message and contact
          details are used solely to respond to your inquiry or verify community
          access requests you initiate.
        </p>
      </section>

      <section id="retention" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          4. Data Retention &amp; Deletion Requests
        </h2>
        <p>
          We retain inquiry emails only as long as reasonably necessary to respond
          and maintain support records. To request deletion of an inquiry you
          submitted, email{" "}
          <a
            href={siteConfig.contact.emailHref}
            className="text-gold-300 underline underline-offset-4"
          >
            {siteConfig.contact.email}
          </a>
          .
        </p>
      </section>

      <section id="third-party" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          5. Third-Party Links
        </h2>
        <p>
          External links (such as Exness, XM, TradingView, economic calendars, or
          WhatsApp) are governed by the privacy policies of those respective third
          parties.
        </p>
      </section>
    </LegalPageLayout>
  );
}
