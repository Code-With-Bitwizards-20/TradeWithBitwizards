import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, PlayCircle, QrCode, ShieldAlert } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { CopyButton } from "@/components/CopyButton";

export const metadata: Metadata = buildPageMetadata({
  title: "Broker Partners — Exness & XM",
  description:
    "Official Exness and XM partner links, partner codes (jq8rmoer3e and YXBX7), QR code, and step-by-step video tutorials for account setup and IB change.",
  path: "/partners",
  keywords: [
    "Exness partner code jq8rmoer3e",
    "Exness IB change tutorial",
    "XM partner code YXBX7",
    "XM account registration guide",
  ],
});

export default function PartnersPage() {
  const { exness, xm } = siteConfig.partners;

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
          Partner Information &amp; Setup Guides
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          Exness &amp; XM{" "}
          <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
            Partner Setup &amp; Tutorials
          </span>
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Where eligible in your jurisdiction, register a new account or link an
          existing account using our partner codes below, then message your account
          ID on WhatsApp to request Premium Group access.
        </p>
      </header>

      {/* Exness Section */}
      <section className="glass-premium glass-specular rounded-3xl border-gold-500/30 p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <span className="glass-light rounded-full border-gold-500/35 bg-gold-500/12 px-3 py-1 font-mono text-xs font-semibold text-gold-300">
                Partner Broker 01
              </span>
              <span className="text-xs text-slate-400">New Account or IB Change</span>
            </div>

            <h2 className="font-display text-2xl font-bold text-slate-100 sm:text-3xl">
              Exness Partner Setup
            </h2>

            <div className="glass-light flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Exness Partner Code
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-gold-300">
                  {exness.partnerCode}
                </p>
              </div>
              <CopyButton value={exness.partnerCode} label="Copy Code" />
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={exness.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-metallic inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                Register on Exness (Web)
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={exness.mobileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-light inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-gold-500/45"
              >
                Exness Mobile App Link
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Adjacent Partner & Risk Disclosure */}
            <div className="glass-light rounded-xl border-gold-500/25 p-3.5 text-xs leading-relaxed text-slate-400">
              <p className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                <span>
                  <strong className="text-slate-200">Partner &amp; Risk Notice:</strong>{" "}
                  Trade With BitWizards participates in Exness&apos;s introducing-broker
                  program. Availability depends on your country and local laws.
                  Leveraged trading carries a high risk of loss.{" "}
                  <Link
                    href="/affiliate-disclosure"
                    className="text-gold-300 underline underline-offset-4"
                  >
                    Affiliate Disclosure
                  </Link>
                </span>
              </p>
            </div>

            {/* Exness QR Code */}
            <div className="glass-light flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center">
              <div className="shrink-0 self-start overflow-hidden rounded-xl bg-white p-2">
                <Image
                  src={exness.qrImage}
                  alt="Exness Partner Registration QR Code"
                  width={112}
                  height={112}
                  className="h-28 w-28 object-contain"
                />
              </div>
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-100">
                  <QrCode className="h-4 w-4 text-gold-300" aria-hidden="true" />
                  Scan Exness Partner QR
                </p>
                <p className="text-xs leading-relaxed text-slate-400">
                  Scan this QR code with your phone camera to open the Exness
                  partner registration link directly.
                </p>
              </div>
            </div>
          </div>

          {/* Exness Video Tutorial */}
          <div className="space-y-3 lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-100">
              <PlayCircle className="h-4 w-4 text-gold-300" aria-hidden="true" />
              {exness.tutorialTitle}
            </p>
            <div className="glass-standard overflow-hidden rounded-2xl bg-black p-1">
              <video
                controls
                preload="metadata"
                playsInline
                aria-label={exness.tutorialTitle}
                className="aspect-video w-full rounded-xl bg-black"
              >
                <source src={exness.tutorialVideoWebm} type="video/webm" />
                <source src={exness.tutorialVideoMp4} type="video/mp4" />
                Your browser does not support embedded video playback.
              </video>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Step-by-step guide: Log in to your Exness Personal Area → open
              Exness Assistant chat → type &ldquo;change partner&rdquo; → enter
              partner code <code className="text-gold-300">{exness.partnerCode}</code>{" "}
              and complete verification.
            </p>
          </div>
        </div>
      </section>

      {/* XM Section */}
      <section className="glass-standard rounded-3xl border-emerald-500/25 p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <span className="glass-light rounded-full border-emerald-500/35 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-semibold text-emerald-500">
                Partner Broker 02
              </span>
              <span className="text-xs text-slate-400">New Account or Additional MT4/MT5</span>
            </div>

            <h2 className="font-display text-2xl font-bold text-slate-100 sm:text-3xl">
              XM Partner Setup
            </h2>

            <div className="glass-light flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  XM Partner Code
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-emerald-500">
                  {xm.partnerCode}
                </p>
              </div>
              <CopyButton value={xm.partnerCode} label="Copy Code" />
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={xm.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-metallic inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                Create XM Account via Partner Link
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Adjacent Partner & Risk Disclosure */}
            <div className="glass-light rounded-xl border-emerald-500/25 p-3.5 text-xs leading-relaxed text-slate-400">
              <p className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>
                  <strong className="text-slate-200">Partner &amp; Risk Notice:</strong>{" "}
                  Trade With BitWizards participates in XM&apos;s partner program.
                  Account availability depends on your country and applicable
                  regulations. Leveraged CFDs carry high risk of loss.{" "}
                  <Link
                    href="/affiliate-disclosure"
                    className="text-gold-300 underline underline-offset-4"
                  >
                    Affiliate Disclosure
                  </Link>
                </span>
              </p>
            </div>

            <div className="glass-light rounded-2xl p-4 text-xs leading-relaxed text-slate-300">
              <p className="font-semibold text-slate-100">
                Already have an XM profile?
              </p>
              <p className="mt-1 text-slate-400">
                As shown in the tutorial video, open an additional trading account
                in your XM app/portal, select MT4 or MT5, choose your account type,
                and enter partner code{" "}
                <code className="font-semibold text-emerald-500">{xm.partnerCode}</code>{" "}
                in the &ldquo;Have a Partner Code?&rdquo; field.
              </p>
            </div>
          </div>

          {/* XM Video Tutorial */}
          <div className="space-y-3 lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-100">
              <PlayCircle className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              {xm.tutorialTitle}
            </p>
            <div className="glass-standard flex justify-center overflow-hidden rounded-2xl bg-black p-1">
              <video
                controls
                preload="metadata"
                playsInline
                aria-label={xm.tutorialTitle}
                className="max-h-[460px] w-auto rounded-xl bg-black"
              >
                <source src={xm.tutorialVideoWebm} type="video/webm" />
                <source src={xm.tutorialVideoMp4} type="video/mp4" />
                Your browser does not support embedded video playback.
              </video>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
