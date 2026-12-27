import { LegalPageLayout } from "@/components/LegalPageLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Cookie Policy",
  description:
    "Learn how Trade With BitWizards uses cookies and similar technologies on this website.",
  path: "/cookie-policy",
  keywords: ["website cookies", "cookie preferences"],
});

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      lastUpdated="2026-12-10"
      sections={[
        { id: "essential", label: "1. Essential Functionality" },
        { id: "third-party-services", label: "2. Third-Party Services" },
      ]}
    >
      <section id="essential" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          1. Essential Functionality
        </h2>
        <p>
          Trade With BitWizards does not currently load non-essential advertising
          or analytics cookies. If optional analytics are added in the future, a
          consent mechanism will be implemented where required by applicable law
          before non-essential scripts run.
        </p>
      </section>

      <section id="third-party-services" className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-slate-100">
          2. Third-Party Links &amp; Tools
        </h2>
        <p>
          External websites linked from this platform (such as WhatsApp, Exness, XM,
          or social platforms) may use their own cookies in accordance with their
          respective policies.
        </p>
      </section>
    </LegalPageLayout>
  );
}
