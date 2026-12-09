import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export function LegalPageLayout({
  title,
  lastUpdated,
  children,
}: LegalPageLayoutProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="space-y-3 border-b border-white/10 pb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
          Compliance &amp; Legal Information
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          {title}
        </h1>
        <p className="text-xs text-slate-400">Draft Template · Last reviewed: {lastUpdated}</p>
      </header>

      <aside className="rounded-xl border border-gold-500/35 bg-gold-500/10 p-4 text-xs leading-relaxed text-gold-300 sm:text-sm">
        <div className="flex items-start gap-2.5">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            <strong>Pre-Launch Legal Review Notice:</strong> This page contains
            structured draft wording for informational readiness. Obtain qualified,
            jurisdiction-specific legal review (including Pakistan regulatory
            compliance where applicable) before commercial launch or activating any
            affiliate/referral links.
          </p>
        </div>
      </aside>

      <div className="space-y-6 text-sm leading-relaxed text-slate-300 sm:text-base">
        {children}
      </div>
    </article>
  );
}
