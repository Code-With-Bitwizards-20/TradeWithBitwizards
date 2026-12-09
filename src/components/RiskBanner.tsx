import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";

interface RiskBannerProps {
  compact?: boolean;
  className?: string;
}

export function RiskBanner({ compact = false, className = "" }: RiskBannerProps) {
  return (
    <aside
      aria-label="Trading Risk Disclosure"
      className={`rounded-2xl border border-gold-500/30 bg-navy-900/95 p-5 sm:p-6 ${className}`}
    >
      <div className="flex items-start gap-3.5">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-500/30 bg-gold-500/10 text-gold-300">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-2 text-sm leading-relaxed text-slate-300">
          <p className="font-display font-semibold text-slate-100">
            Risk Warning &amp; Educational Notice
          </p>
          <p>{siteConfig.disclosures.riskWarning}</p>
          {!compact && (
            <p className="text-slate-400">
              {siteConfig.disclosures.notRegulatedNotice}{" "}
              <Link
                href="/risk-disclosure"
                className="font-medium text-gold-300 underline decoration-gold-500/40 underline-offset-4 hover:text-gold-500"
              >
                Read full Risk Disclosure
              </Link>{" "}
              and{" "}
              <Link
                href="/disclaimer"
                className="font-medium text-gold-300 underline decoration-gold-500/40 underline-offset-4 hover:text-gold-500"
              >
                General Disclaimer
              </Link>
              .
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
