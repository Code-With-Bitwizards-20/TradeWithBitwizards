import Link from "next/link";
import { Code2, ExternalLink, Mail, MessageCircle, Phone, Radio } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/BrandMark";
import { RiskBanner } from "@/components/RiskBanner";

export function SiteFooter() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-white/[0.08] bg-navy-950 pt-12 pb-10">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <RiskBanner />

        <div className="grid gap-10 border-t border-white/[0.08] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandMark />
            <p className="text-sm leading-relaxed text-slate-400">
              {siteConfig.brand.tagline}
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              {siteConfig.brand.independenceNotice}
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-gold-300">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Signals & VIP Group", href: "/signals" },
                { label: "Broker Partners (Exness & XM)", href: "/partners" },
                { label: "Market Analysis", href: "/analysis" },
                { label: "Forex Master Course ($20)", href: "/education#course" },
                { label: "Risk Management", href: "/risk-management" },
                { label: "Trading Journey & Journal", href: "/journal" },
                { label: "About", href: "/about" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-gold-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-gold-300">
              Compliance &amp; Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-gold-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Channels */}
          <div>
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-gold-300">
              Connect &amp; Channels
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.contact.whatsappChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-medium text-emerald-500 transition-colors hover:text-emerald-400"
                >
                  <Radio className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Free WhatsApp Signals Channel</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-gold-300"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                  <span>WhatsApp Support ({siteConfig.contact.phoneDisplay})</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-gold-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                  <span className="break-all">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-gold-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Sister Brand / Tech Showcase Link */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-navy-900/70 p-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-500/30 bg-gold-500/10 text-gold-300">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                BitWizards Tech Studio
              </p>
              <p className="text-xs text-slate-400">
                Explore software, web engineering &amp; digital solutions by Code With BitWizards.
              </p>
            </div>
          </div>
          <a
            href={siteConfig.ecosystem.codeWithBitwizardsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-xl border border-gold-500/35 bg-gold-500/10 px-4 py-2 text-xs font-semibold text-gold-300 transition-colors hover:bg-gold-500/20"
          >
            Visit Code With BitWizards
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p>
            Educational &amp; informational content only. Leveraged trading carries high risk.
          </p>
        </div>
      </div>
    </footer>
  );
}
