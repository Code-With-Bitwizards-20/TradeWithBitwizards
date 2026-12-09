import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  MessageCircle,
  Radio,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { CopyButton } from "@/components/CopyButton";

export const metadata: Metadata = buildPageMetadata({
  title: "Forex Signals & Premium Group",
  description:
    "Join the Free WhatsApp Signals Channel or access the Premium Group via Exness/XM partner registration or monthly subscription ($10 / 2,500 PKR).",
  path: "/signals",
  keywords: [
    "free forex signals WhatsApp",
    "premium forex signals group",
    "XAUUSD gold signals",
    "Binance Pay forex signals",
    "SadaPay forex subscription",
  ],
});

export default function SignalsPage() {
  const { exness, xm } = siteConfig.partners;
  const { paymentMethods } = siteConfig.premium;

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-500">
          <Radio className="h-3.5 w-3.5" aria-hidden="true" />
          Forex &amp; Gold Signals Access
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          Free Channel &amp;{" "}
          <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
            Premium Group
          </span>
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Follow our market ideas in the free WhatsApp channel or join the Premium
          Group using either our Exness / XM partner access or a monthly subscription.
        </p>
      </header>

      {/* Free WhatsApp Signals Channel */}
      <section className="card-obsidian relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
              Free Access · Open Channel
            </span>
            <h2 className="font-display text-2xl font-bold text-slate-100 sm:text-3xl">
              Free WhatsApp Signals Channel
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Get market updates, educational setups, and key session notes directly
              on WhatsApp at zero cost.
            </p>
          </div>
          <a
            href={siteConfig.contact.whatsappChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-500/45 bg-emerald-500/15 px-6 py-3 text-sm font-semibold text-emerald-500 transition-colors hover:bg-emerald-500/25"
          >
            <Radio className="h-4 w-4" aria-hidden="true" />
            Join Free WhatsApp Channel
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Two Methods to Join Premium Group */}
      <section className="space-y-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
            2 Ways to Join
          </p>
          <h2 className="font-display text-2xl font-bold text-slate-100 sm:text-3xl">
            How to Join the Premium Group
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Method 1: Broker Partner */}
          <div className="card-obsidian flex flex-col justify-between rounded-3xl border border-gold-500/30 p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/35 bg-gold-500/10 px-3 py-1 text-xs font-semibold text-gold-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Method 1 · No Monthly Fee
                </span>
                <span className="font-mono text-xs text-emerald-500">
                  Via Broker Partner
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-slate-100">
                  Register or Change IB with Exness / XM
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Open a new account using our Exness or XM partner link, or link an
                  existing account using our partner code, and message us your
                  account ID on WhatsApp to be added to the Premium Group.
                </p>
              </div>

              <div className="space-y-4">
                {/* Exness Box */}
                <div className="rounded-2xl border border-white/10 bg-navy-950/90 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold text-slate-100">
                      Exness Partner Code
                    </span>
                    <div className="flex items-center gap-2">
                      <code className="rounded-lg border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-gold-300">
                        {exness.partnerCode}
                      </code>
                      <CopyButton value={exness.partnerCode} />
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={exness.webUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-metallic inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                    >
                      Exness Web Link
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={exness.mobileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-navy-900 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-gold-500/45"
                    >
                      Exness Mobile Link
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* XM Box */}
                <div className="rounded-2xl border border-white/10 bg-navy-950/90 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold text-slate-100">
                      XM Partner Code
                    </span>
                    <div className="flex items-center gap-2">
                      <code className="rounded-lg border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-gold-300">
                        {xm.partnerCode}
                      </code>
                      <CopyButton value={xm.partnerCode} />
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={xm.webUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-metallic inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                    >
                      XM Partner Link
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <Link
                      href="/partners"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-navy-900 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-gold-500/45"
                    >
                      Watch Video Tutorials &amp; QR
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-500 transition-colors hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send Account ID on WhatsApp to Join
            </a>
          </div>

          {/* Method 2: Monthly Subscription */}
          <div className="card-obsidian flex flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-slate-200">
                  <CreditCard className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                  Method 2 · Direct Subscription
                </span>
                <span className="font-mono text-sm font-bold text-gold-300">
                  {siteConfig.premium.monthlyUsd} / {siteConfig.premium.monthlyPkr}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-slate-100">
                  Monthly Subscription Payment
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Prefer to keep your existing broker setup? Subscribe monthly for{" "}
                  <strong className="text-gold-300">$10 USD</strong> or{" "}
                  <strong className="text-gold-300">2,500 PKR</strong> using any
                  verified payment method below.
                </p>
              </div>

              <div className="space-y-3.5">
                {/* Binance ID */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-navy-950/90 p-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Binance Pay ID
                    </p>
                    <p className="mt-1 font-mono text-base font-semibold text-slate-100">
                      {paymentMethods.binanceId}
                    </p>
                  </div>
                  <CopyButton value={paymentMethods.binanceId} label="Copy ID" />
                </div>

                {/* SadaPay Pakistan & IBAN */}
                <div className="space-y-3 rounded-2xl border border-white/10 bg-navy-950/90 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        SadaPay Account (Pakistan)
                      </p>
                      <p className="mt-1 font-mono text-base font-semibold text-slate-100">
                        {paymentMethods.sadapayAccount}
                      </p>
                    </div>
                    <CopyButton value={paymentMethods.sadapayAccount} label="Copy Number" />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        SadaPay IBAN (International)
                      </p>
                      <p className="mt-1 break-all font-mono text-xs font-semibold text-gold-300 sm:text-sm">
                        {paymentMethods.sadapayIban}
                      </p>
                    </div>
                    <CopyButton value={paymentMethods.sadapayIban} label="Copy IBAN" />
                  </div>
                </div>

                {/* USDT TRC-20 + QR */}
                <div className="rounded-2xl border border-white/10 bg-navy-950/90 p-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white p-1.5">
                      <Image
                        src={paymentMethods.trc20QrImage}
                        alt="USDT TRC-20 deposit QR code"
                        width={96}
                        height={96}
                        className="h-24 w-24 object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        USDT (TRC-20 Network Only)
                      </p>
                      <p className="break-all font-mono text-xs font-semibold text-emerald-500">
                        {paymentMethods.trc20Address}
                      </p>
                      <CopyButton value={paymentMethods.trc20Address} label="Copy TRC-20" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-metallic mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send Payment Screenshot on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Responsible Expectations */}
      <section className="card-obsidian rounded-2xl p-6 sm:p-8">
        <div className="flex items-start gap-3.5">
          <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-gold-300" aria-hidden="true" />
          <div className="space-y-2 text-sm leading-relaxed text-slate-300">
            <h2 className="font-display text-lg font-semibold text-slate-100">
              Discipline &amp; Risk Reminder
            </h2>
            <ul className="space-y-1.5 text-slate-400">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>Always manage position size and risk per trade according to your own account equity.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>No signal or analysis guarantees profits. Leveraged forex/CFD trading involves high risk of loss.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
