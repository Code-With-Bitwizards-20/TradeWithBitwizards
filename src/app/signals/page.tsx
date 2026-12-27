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
    "Compare Free WhatsApp Signals and Premium Group access via eligible Exness/XM partner setup or monthly subscription ($10 / 2,500 PKR).",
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
        <div className="glass-light inline-flex items-center gap-2 rounded-full border-emerald-500/35 bg-emerald-500/12 px-3.5 py-1 text-xs font-medium text-emerald-500">
          <Radio className="h-3.5 w-3.5" aria-hidden="true" />
          Forex &amp; Gold (XAUUSD) Signals Access
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          Free Channel &amp;{" "}
          <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
            Premium Group
          </span>
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Compare our Free WhatsApp Channel and the two ways to access our
          Premium Group. All setups shared are general market commentary and
          trade ideas—not personalized financial advice or guaranteed returns.
        </p>
      </header>

      {/* 3-Column Liquid Glass Comparison Grid */}
      <section aria-labelledby="compare-heading" className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
            Access Comparison
          </p>
          <h2
            id="compare-heading"
            className="mt-1.5 font-display text-2xl font-bold text-slate-100 sm:text-3xl"
          >
            Choose Your Access Route
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Option A: Free Channel */}
          <div className="glass-standard flex flex-col justify-between rounded-3xl p-6 sm:p-7">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="glass-light inline-flex items-center gap-1.5 rounded-full border-emerald-500/35 bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-500">
                  Option A · Free
                </span>
                <span className="font-mono text-sm font-bold text-emerald-500">
                  $0
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-slate-100">
                  Free WhatsApp Channel
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Open WhatsApp broadcast channel with selected market updates,
                  educational chart notes, and session commentary.
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-white/10 pt-4 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                  <span>No registration or monthly fee required</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                  <span>Selected Forex &amp; XAUUSD commentary</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                  <span>Instant access via WhatsApp Channel link</span>
                </li>
              </ul>
            </div>

            <a
              href={siteConfig.contact.whatsappChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/45 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-500 transition-colors hover:bg-emerald-500/25"
            >
              <Radio className="h-4 w-4" aria-hidden="true" />
              Join Free Channel
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Option B: Premium via Partner Route */}
          <div className="glass-premium glass-specular flex flex-col justify-between rounded-3xl border-gold-500/40 p-6 sm:p-7">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="glass-light inline-flex items-center gap-1.5 rounded-full border-gold-500/40 bg-gold-500/12 px-3 py-1 text-xs font-semibold text-gold-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Option B · Partner Route
                </span>
                <span className="font-mono text-xs font-semibold text-emerald-500">
                  No Monthly Fee
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-slate-100">
                  Premium via Exness / XM
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Where permitted in your jurisdiction, register or link an
                  existing account with our Exness or XM partner code and send
                  your account ID on WhatsApp for manual verification.
                </p>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-4">
                <div className="glass-light flex items-center justify-between gap-2 rounded-xl p-3">
                  <div>
                    <p className="text-[11px] text-slate-400">Exness Partner Code</p>
                    <p className="font-mono text-sm font-bold text-gold-300">
                      {exness.partnerCode}
                    </p>
                  </div>
                  <CopyButton value={exness.partnerCode} label="Copy" />
                </div>

                <div className="glass-light flex items-center justify-between gap-2 rounded-xl p-3">
                  <div>
                    <p className="text-[11px] text-slate-400">XM Partner Code</p>
                    <p className="font-mono text-sm font-bold text-emerald-500">
                      {xm.partnerCode}
                    </p>
                  </div>
                  <CopyButton value={xm.partnerCode} label="Copy" />
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-400">
                Eligibility Notice: Broker availability and introducing-broker
                rules vary by country. Ensure trading with third-party brokers is
                lawful in your jurisdiction.{" "}
                <Link
                  href="/affiliate-disclosure"
                  className="text-gold-300 underline underline-offset-4"
                >
                  Partner Disclosure
                </Link>
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <Link
                href="/partners"
                className="btn-gold-metallic inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                Partner Links, QR &amp; Videos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-light inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-emerald-500 hover:border-emerald-500/45"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Verify Account ID on WhatsApp
              </a>
            </div>
          </div>

          {/* Option C: Direct Monthly Subscription */}
          <div className="glass-standard flex flex-col justify-between rounded-3xl p-6 sm:p-7">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="glass-light inline-flex items-center gap-1.5 rounded-full border-white/15 px-3 py-1 text-xs font-semibold text-slate-200">
                  <CreditCard className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                  Option C · Monthly
                </span>
                <span className="font-mono text-sm font-bold text-gold-300">
                  {siteConfig.premium.monthlyUsd}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-slate-100">
                  Direct Monthly Subscription
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Keep your existing broker setup with a monthly access fee of{" "}
                  <strong className="text-gold-300">$10 USD</strong> or{" "}
                  <strong className="text-gold-300">2,500 PKR</strong>.
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-white/10 pt-4 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                  <span>Full Premium Group Forex &amp; XAUUSD trade ideas</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                  <span>Payable via Binance Pay, USDT (TRC-20), or SadaPay</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                  <span>30-day access activated after manual verification</span>
                </li>
              </ul>
            </div>

            <a
              href="#payments"
              className="glass-light mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border-gold-500/40 px-5 py-3 text-sm font-semibold text-gold-300 hover:bg-gold-500/15"
            >
              View Payment Details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Dedicated Payment Cards & Manual Verification Procedure */}
      <section id="payments" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
            Payment &amp; Verification
          </p>
          <h2 className="font-display text-2xl font-bold text-slate-100 sm:text-3xl">
            Subscription Payment Methods ($10 / 2,500 PKR)
          </h2>
          <p className="text-sm text-slate-300">
            Also accepted for the <strong className="text-gold-300">$20 Lifetime Forex Master Course</strong>.
            Payments are never automatically confirmed on this site—after
            sending payment, share your receipt screenshot on WhatsApp for manual
            verification.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Binance Pay */}
          <div className="glass-standard flex flex-col justify-between rounded-2xl p-5 sm:p-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Global Crypto Transfer
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-100">
                Binance Pay ID
              </h3>
              <p className="mt-3 font-mono text-xl font-bold text-gold-300">
                {paymentMethods.binanceId}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Amount: $10 USDT (Monthly VIP) or $20 USDT (Lifetime Course).
              </p>
            </div>
            <div className="mt-5">
              <CopyButton value={paymentMethods.binanceId} label="Copy Binance ID" />
            </div>
          </div>

          {/* SadaPay */}
          <div className="glass-standard flex flex-col justify-between rounded-2xl p-5 sm:p-6">
            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Pakistan &amp; International Bank
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-100">
                  SadaPay Account &amp; IBAN
                </h3>
              </div>

              <div className="glass-light flex items-center justify-between gap-2 rounded-xl p-3">
                <div>
                  <p className="text-[11px] text-slate-400">SadaPay (Pakistan)</p>
                  <p className="font-mono text-sm font-semibold text-slate-100">
                    {paymentMethods.sadapayAccount}
                  </p>
                </div>
                <CopyButton value={paymentMethods.sadapayAccount} label="Copy" />
              </div>

              <div className="glass-light flex items-center justify-between gap-2 rounded-xl p-3">
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-400">International IBAN</p>
                  <p className="break-all font-mono text-xs font-semibold text-gold-300">
                    {paymentMethods.sadapayIban}
                  </p>
                </div>
                <CopyButton value={paymentMethods.sadapayIban} label="Copy" />
              </div>
              <p className="text-xs text-slate-400">Amount: 2,500 PKR / month.</p>
            </div>
          </div>

          {/* USDT TRC-20 */}
          <div className="glass-standard rounded-2xl p-5 sm:p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-emerald-500">
              Network: TRC-20 Only (TRON)
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-100">
              USDT (TRC-20) Address &amp; QR
            </h3>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="shrink-0 self-start overflow-hidden rounded-xl border border-white/10 bg-white p-1.5">
                <Image
                  src={paymentMethods.trc20QrImage}
                  alt="USDT TRC-20 network deposit QR code"
                  width={96}
                  height={96}
                  className="h-24 w-24 object-contain"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <p className="break-all font-mono text-xs font-semibold text-emerald-500">
                  {paymentMethods.trc20Address}
                </p>
                <CopyButton value={paymentMethods.trc20Address} label="Copy TRC-20" />
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              Double-check that your wallet is set to the <strong>TRC-20</strong>{" "}
              network before sending. Sending over another network may result in
              permanent loss of funds.
            </p>
          </div>
        </div>

        <div className="glass-premium flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="space-y-1">
            <h3 className="font-display text-base font-semibold text-slate-100">
              Manual Verification &amp; Subscription Terms
            </h3>
            <p className="text-xs leading-relaxed text-slate-300">
              1. Complete your transfer or partner link. 2. Message us on WhatsApp
              with your screenshot or broker account ID. 3. Access is granted after
              manual verification. Monthly subscriptions do not auto-renew and are
              non-refundable once the active billing month begins.
            </p>
          </div>
          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-metallic inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Verify on WhatsApp
          </a>
        </div>
      </section>

      {/* Responsible Expectations */}
      <section className="glass-standard rounded-2xl p-6 sm:p-8">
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
                <span>No signal or market commentary guarantees profits. Leveraged trading carries a high risk of loss.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
