import Link from "next/link";
import { Code2, ExternalLink, Mail, MessageCircle, Phone, Radio } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/BrandMark";
import { RiskBanner } from "@/components/RiskBanner";
import { SocialLinks } from "@/components/SocialLinks";

export function SiteFooter() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-white/[0.08] bg-navy-950/95 pt-12 pb-10">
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
                { label: "Education & Course ($20)", href: "/education" },
                { label: "Risk Management", href: "/risk-management" },
                { label: "Trading Journal", href: "/journal" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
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
            <h3 className="mt-6 font-display text-[11px] font-semibold uppercase tracking-widest text-gold-300">
              Official Social &amp; WhatsApp Channels
            </h3>
            <div className="mt-3">
              <SocialLinks variant="icons" />
            </div>
          </div>
        </div>

        {/* Secondary Developer Credit */}
        <div className="glass-standard flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <div className="glass-light flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gold-300">
              <Code2 className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">
                Web Engineering by Code With BitWizards
              </p>
              <p className="text-[11px] text-slate-400">
                Separate software &amp; web studio identity.
              </p>
            </div>
          </div>
          <a
            href={siteConfig.ecosystem.codeWithBitwizardsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-light inline-flex min-h-[38px] shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-1.5 text-xs font-medium text-gold-300 transition-colors hover:border-gold-500/45"
          >
            code-with-bitwizards.vercel.app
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
