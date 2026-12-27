import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  CreditCard,
  ExternalLink,
  FileSpreadsheet,
  Globe2,
  Mail,
  MessageCircle,
  Radio,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { analysisNotes } from "@/content/analysis";
import { educationArticles } from "@/content/education";
import { buildPageMetadata } from "@/lib/seo";
import {
  ChartLineMotif,
  FadeInSection,
  HeroReveal,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { GlassStatCard } from "@/components/glass/LiquidGlass";
import { CourseShowcase } from "@/components/CourseShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Forex Signals, Gold Analysis & Trading Education",
  description:
    "Explore Forex and Gold (XAUUSD) market analysis, Free & Premium signal access, structured trading education, and risk management from Trade With BitWizards.",
  path: "/",
  keywords: [
    "forex signals",
    "XAUUSD gold analysis",
    "Trade Smart Analyze Deep Grow Consistently",
  ],
});

export default function HomePage() {
  const latestAnalysis = analysisNotes.slice(0, 3);
  const latestEducation = educationArticles.slice(0, 3);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brand.name,
    url: siteConfig.siteUrl,
    email: siteConfig.contact.email,
    description: siteConfig.brand.description,
    sameAs: siteConfig.socialLinks.map((s) => s.href),
  };

  return (
    <>
      <JsonLd data={orgJsonLd} />

      {/* Liquid Glass FinTech Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-editorial-grid bg-hero-glow py-14 sm:py-22 lg:py-26">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <HeroReveal>
              <div className="glass-light inline-flex max-w-full items-center gap-2 rounded-full border-gold-500/35 px-3.5 py-1.5 text-[11px] font-medium text-gold-300 sm:text-xs">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                <span className="truncate">
                  Trade Smart. Analyze Deep. Grow Consistently.
                </span>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.08}>
              <h1 className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
                Forex &amp; Gold{" "}
                <span className="bg-gradient-to-r from-gold-300 via-gold-500 to-emerald-500 bg-clip-text text-transparent">
                  Market Analysis
                </span>{" "}
                &amp; Disciplined Education.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-lg">
                Trade With BitWizards brings together higher-timeframe Forex &amp;
                XAUUSD research, risk management frameworks, a structured Forex
                education course, and transparent community signal channels.
              </p>
            </HeroReveal>

            {/* Clear Single-Primary-CTA Hierarchy */}
            <HeroReveal delay={0.16}>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/signals"
                  className="btn-gold-metallic inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5 active:scale-[0.99]"
                >
                  Join Premium Group
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.contact.whatsappChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-light inline-flex min-h-[48px] items-center gap-2 rounded-full border-emerald-500/45 bg-emerald-500/12 px-5 py-3 text-sm font-semibold text-emerald-500 transition-all hover:-translate-y-0.5 hover:bg-emerald-500/20"
                >
                  <Radio className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Free Signals Channel
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
                <Link
                  href="/education#course"
                  className="font-medium text-gold-300 underline decoration-gold-500/40 underline-offset-4 hover:text-gold-500"
                >
                  Explore $20 Forex Education Course
                </Link>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <Link
                  href="/risk-management"
                  className="font-medium text-slate-300 underline decoration-white/20 underline-offset-4 hover:text-gold-300"
                >
                  Position-Size Calculator
                </Link>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.22}>
              <p className="text-xs leading-relaxed text-slate-400">
                Educational &amp; informational service only. Leveraged trading carries
                high risk of loss.{" "}
                <Link
                  href="/risk-disclosure"
                  className="text-gold-300 underline decoration-gold-500/40 underline-offset-4 hover:text-gold-500"
                >
                  Read Risk Disclosure
                </Link>
              </p>
            </HeroReveal>
          </div>

          {/* Right Hero Showcase */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <HeroReveal delay={0.14}>
              <div className="glass-premium glass-specular rounded-3xl p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <div className="glass-light relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-gold-500/35 p-1.5 shadow-[0_0_30px_rgba(216,175,100,0.22)] sm:h-20 sm:w-20">
                    <Image
                      src={siteConfig.brand.emblemLogoPath}
                      alt="Trade With BitWizards Emblem"
                      width={72}
                      height={72}
                      className="h-full w-full object-contain"
                      priority
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-gold-300 sm:text-[11px]">
                      Trading Community Since 2023
                    </p>
                    <h2 className="mt-1 truncate font-display text-lg font-bold text-slate-100 sm:text-xl">
                      {siteConfig.brand.name}
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Forex &amp; Gold (XAUUSD) · Market Analysis · Risk Management
                    </p>
                  </div>
                </div>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.22}>
              <ChartLineMotif />
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Market Focus Glass Strip */}
      <section className="border-b border-white/[0.08] bg-navy-900/45 py-8">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <GlassStatCard
            icon={<Globe2 className="h-5 w-5" aria-hidden="true" />}
            label="Primary Instruments"
            value="XAU/USD (Gold) & Major FX"
            sublabel="Multi-timeframe structural context"
          />
          <GlassStatCard
            icon={<Compass className="h-5 w-5" aria-hidden="true" />}
            label="Key Session Windows"
            value="London & New York Overlaps"
            sublabel="Scheduled macro event awareness"
          />
          <GlassStatCard
            icon={<ShieldCheck className="h-5 w-5" aria-hidden="true" />}
            label="Risk Standard"
            value="Fixed % Risk & Invalidation"
            sublabel="No profit guarantees or hype"
          />
        </div>
      </section>

      {/* Signals & Community Access */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">
                  Signals &amp; Community
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                  Free Channel &amp; Premium Group Access
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                  Follow our open WhatsApp channel or join the Premium Group via
                  eligible broker partner setup or monthly subscription.
                </p>
              </div>
              <Link
                href="/signals"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 hover:text-gold-500"
              >
                Compare all options
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeInSection>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <SpotlightCard className="flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="glass-light inline-flex items-center gap-1.5 rounded-full border-emerald-500/35 bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-500">
                  <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                  Free Channel
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-100">
                  Free WhatsApp Signals
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Open WhatsApp channel sharing selected market setups, structural
                  levels, and session notes at zero cost.
                </p>
              </div>
              <a
                href={siteConfig.contact.whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-500 hover:bg-emerald-500/25"
              >
                Join Free Channel
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </SpotlightCard>

            <SpotlightCard className="glass-specular flex flex-col justify-between rounded-3xl border-gold-500/35 p-6">
              <div>
                <span className="glass-light inline-flex items-center gap-1.5 rounded-full border-gold-500/35 bg-gold-500/12 px-3 py-1 text-xs font-semibold text-gold-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Method 1 · Broker Partner
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-100">
                  Partner Route (Where Eligible)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Subject to local eligibility rules, register or link Exness (
                  <code className="text-gold-300">
                    {siteConfig.partners.exness.partnerCode}
                  </code>
                  ) or XM (
                  <code className="text-gold-300">
                    {siteConfig.partners.xm.partnerCode}
                  </code>
                  ) and send your account ID on WhatsApp.
                </p>
              </div>
              <Link
                href="/partners"
                className="btn-gold-metallic mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                Setup Guides, QR &amp; Videos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </SpotlightCard>

            <SpotlightCard className="flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="glass-light inline-flex items-center gap-1.5 rounded-full border-white/15 px-3 py-1 text-xs font-semibold text-slate-200">
                  <CreditCard className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                  Method 2 · Monthly Plan
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-100">
                  $10 / 2,500 PKR Monthly
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Keep your existing broker and subscribe monthly via Binance Pay
                  ID, USDT (TRC-20 network), or SadaPay (Pakistan &amp; IBAN).
                </p>
              </div>
              <Link
                href="/signals"
                className="glass-light mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-gold-500/35 px-4 py-2.5 text-sm font-semibold text-gold-300 hover:bg-gold-500/20"
              >
                View Payment Details &amp; QR
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Becoming a Forex Master ($20 Lifetime Course) */}
      <section className="border-t border-white/[0.08] bg-navy-900/35 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <CourseShowcase />
          </FadeInSection>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="border-t border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
                Core Pillars
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                What You Will Find Here
              </h2>
            </div>
          </FadeInSection>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Compass,
                title: "Market Breakdowns",
                description:
                  "Illustrative structure studies covering macro drivers and invalidation scenarios.",
                href: "/analysis",
              },
              {
                icon: BookOpen,
                title: "Forex Education",
                description:
                  "Beginner-to-intermediate guides, glossary, quiz, and our $20 recorded video course.",
                href: "/education",
              },
              {
                icon: ShieldCheck,
                title: "Risk Management",
                description:
                  "Position-sizing frameworks, drawdown control, and an interactive lot-size calculator.",
                href: "/risk-management",
              },
              {
                icon: FileSpreadsheet,
                title: "Trading Journal",
                description:
                  "Active in the trading community since 2023 with strict recordkeeping standards.",
                href: "/journal",
              },
            ].map((pillar, idx) => (
              <FadeInSection key={pillar.title} delay={idx * 0.05}>
                <SpotlightCard className="h-full rounded-2xl p-6">
                  <Link
                    href={pillar.href}
                    className="group flex h-full flex-col justify-between"
                  >
                    <div>
                      <div className="glass-light flex h-11 w-11 items-center justify-center rounded-xl border-gold-500/30 text-gold-300">
                        <pillar.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold text-slate-100 group-hover:text-gold-300">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {pillar.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-gold-300">
                      Explore
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </SpotlightCard>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Analysis Library & Educational Insights */}
      <section className="border-t border-white/[0.08] bg-navy-900/35 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
                Research &amp; Guides
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-100">
                Analysis Library &amp; Educational Insights
              </h2>
            </div>
            <Link
              href="/analysis"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-300 hover:text-gold-500"
            >
              Browse analysis archive
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {latestAnalysis.map((note) => (
              <SpotlightCard key={note.slug} className="rounded-2xl p-6">
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="glass-light rounded-lg border-gold-500/30 px-2.5 py-1 font-mono text-xs font-medium text-gold-300">
                        {note.instrument}
                      </span>
                      <span className="text-xs text-slate-400">
                        Illustrative Example
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-slate-100">
                      <Link
                        href={`/analysis/${note.slug}`}
                        className="hover:text-gold-300"
                      >
                        {note.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {note.summary}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
                    <span>{note.timeframe}</span>
                    <span>Published {note.publishedAt}</span>
                  </div>
                </article>
              </SpotlightCard>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {latestEducation.map((article) => (
              <SpotlightCard key={article.slug} className="rounded-2xl p-6">
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="glass-light rounded-lg border-emerald-500/30 px-2.5 py-1 font-medium text-emerald-500">
                        {article.level}
                      </span>
                      <span className="text-slate-400">{article.readingTime}</span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-slate-100">
                      <Link
                        href={`/education/${article.slug}`}
                        className="hover:text-gold-300"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {article.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-2">
                    <Link
                      href={`/education/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-500 hover:text-emerald-400"
                    >
                      Read guide
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Risk-First Principles */}
      <section className="border-t border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <FadeInSection>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">
                Risk-First Philosophy
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-100">
                Disciplined Process Over Short-Term Hype
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                {siteConfig.brand.experienceNote}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="glass-light inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-gold-500/45 hover:text-gold-300"
                >
                  About Us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/journal"
                  className="glass-light inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-gold-300 transition-colors hover:border-gold-500/45"
                >
                  2023–Present Journey
                </Link>
              </div>
            </FadeInSection>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                title: "1. Capital Preservation First",
                body: "Every setup starts with maximum acceptable loss—never with how much a trade might make.",
              },
              {
                title: "2. Explicit Invalidation",
                body: "If price reaches the level where a thesis is wrong, exiting is mechanical—not a negotiation.",
              },
              {
                title: "3. Unfiltered Journaling",
                body: "Losses, spreads, commissions, and execution mistakes belong in the record alongside wins.",
              },
              {
                title: "4. Zero Guarantees",
                body: "No guaranteed outcomes, no risk-free claims, and no unverified win-rate promises.",
              },
            ].map((item) => (
              <SpotlightCard key={item.title} className="rounded-2xl p-5">
                <TrendingUp className="h-5 w-5 text-gold-300" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-semibold text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {item.body}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-white/[0.08] bg-navy-900/35 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-100">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* Direct Contact CTA */}
      <section className="border-t border-white/[0.08] py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-slate-100 sm:text-3xl">
              Ready to Connect or Join the Community?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
              Message us directly on WhatsApp, email, or via our EmailJS contact form
              for Premium Group verification, course details, or partner setup help.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-2.5 text-sm font-semibold text-emerald-500 transition-colors hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Support
            </a>
            <Link
              href="/contact"
              className="btn-gold-metallic inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
