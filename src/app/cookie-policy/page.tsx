import { LegalPageLayout } from "@/components/LegalPageLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Cookie Policy",
  description: "Learn how Trade With BitWizards uses cookies and similar technologies on this website.",
  path: "/cookie-policy",
  keywords: ["website cookies", "cookie preferences"],
});

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout title="Cookie Policy" lastUpdated="2026-12-09">
      <section className="space-y-3">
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
    </LegalPageLayout>
  );
}
