import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ContactFormClient } from "@/components/ContactFormClient";
import { SocialLinks } from "@/components/SocialLinks";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Trade With BitWizards via our EmailJS contact form, direct email, phone, or WhatsApp.",
  path: "/contact",
  keywords: ["contact Trade With BitWizards", "WhatsApp forex support", "tradewithbitwizards@gmail.com"],
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
          Direct Channels
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
          Contact Trade With BitWizards
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Reach out directly via our contact form, email, telephone, or WhatsApp
          for Premium Group verification, course details, or partner setup help.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <a
          href={siteConfig.contact.emailHref}
          className="card-obsidian group rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-gold-500/45"
        >
          <Mail className="h-6 w-6 text-gold-300" aria-hidden="true" />
          <h2 className="mt-4 font-display text-lg font-semibold text-slate-100">
            Email
          </h2>
          <p className="mt-1.5 break-all text-sm text-slate-300 group-hover:text-gold-300">
            {siteConfig.contact.email}
          </p>
        </a>

        <a
          href={siteConfig.contact.phoneHref}
          className="card-obsidian group rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-gold-500/45"
        >
          <Phone className="h-6 w-6 text-gold-300" aria-hidden="true" />
          <h2 className="mt-4 font-display text-lg font-semibold text-slate-100">
            Phone
          </h2>
          <p className="mt-1.5 text-sm text-slate-300 group-hover:text-gold-300">
            {siteConfig.contact.phoneDisplay}
          </p>
        </a>

        <a
          href={siteConfig.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="card-obsidian group rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-500/60 sm:col-span-2 lg:col-span-1"
        >
          <MessageCircle className="h-6 w-6 text-emerald-500" aria-hidden="true" />
          <h2 className="mt-4 font-display text-lg font-semibold text-slate-100">
            WhatsApp
          </h2>
          <p className="mt-1.5 text-sm text-emerald-500">
            Chat via WhatsApp ({siteConfig.contact.phoneDisplay})
          </p>
        </a>
      </div>

      <section
        aria-labelledby="social-profiles-heading"
        className="glass-premium rounded-3xl p-6 sm:p-8"
      >
        <h2
          id="social-profiles-heading"
          className="font-display text-xl font-semibold text-slate-100"
        >
          Follow Trade With BitWizards
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Find our trading education, market updates, and community on social media.
        </p>
        <div className="mt-5">
          <SocialLinks />
        </div>
      </section>

      <ContactFormClient />
    </div>
  );
}
