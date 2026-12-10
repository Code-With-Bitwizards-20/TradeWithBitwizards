import type { ReactNode } from "react";
import { AlertCircle, ListTree } from "lucide-react";

interface LegalSectionLink {
  id: string;
  label: string;
}

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  sections?: LegalSectionLink[];
  children: ReactNode;
}

export function LegalPageLayout({
  title,
  lastUpdated,
  sections,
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
        <p className="text-xs text-slate-400">
          Draft Template · Last reviewed: {lastUpdated}
        </p>
      </header>

      <aside className="glass-standard rounded-2xl border-gold-500/35 bg-gold-500/10 p-4 text-xs leading-relaxed text-gold-300 sm:text-sm">
        <div className="flex items-start gap-2.5">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            <strong>Pre-Launch Legal Review Notice:</strong> This page contains
            structured draft wording for informational readiness. Obtain qualified,
            jurisdiction-specific legal review (including Pakistan regulatory
            compliance where applicable) before commercial launch or expanding
            referral/payment flows.
          </p>
        </div>
      </aside>

      {sections && sections.length > 0 && (
        <nav
          aria-label="Document contents"
          className="glass-light rounded-2xl p-4 sm:p-5"
        >
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
            <ListTree className="h-4 w-4" aria-hidden="true" />
            Contents
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {sections.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="inline-block rounded-lg border border-white/10 bg-navy-950/70 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-gold-500/45 hover:text-gold-300"
                >
                  {sec.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="glass-standard space-y-6 rounded-3xl p-6 text-sm leading-relaxed text-slate-300 sm:p-8 sm:text-base">
        {children}
      </div>
    </article>
  );
}
