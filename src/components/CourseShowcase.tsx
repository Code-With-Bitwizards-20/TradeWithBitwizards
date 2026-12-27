import Link from "next/link";
import {
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  PlaySquare,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const courseModules = [
  "Module 1: Forex & Gold (XAU/USD) Foundations & Broker Mechanics",
  "Module 2: Higher-Timeframe Market Structure & Liquidity Mapping",
  "Module 3: Multi-Timeframe Top-Down Analysis & Entry Models",
  "Module 4: Risk Management, Lot Sizing & Drawdown Control",
  "Module 5: Session Execution, Trading Psychology & Journaling",
];

export function CourseShowcase() {
  return (
    <section
      id="course"
      aria-labelledby="course-heading"
      className="glass-premium glass-specular relative overflow-hidden rounded-3xl border-gold-500/35 p-6 sm:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="glass-light inline-flex items-center gap-1.5 rounded-full border-gold-500/40 bg-gold-500/15 px-3.5 py-1 text-xs font-semibold text-gold-300">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              Structured Recorded Video Course
            </span>
            <span className="glass-light inline-flex items-center gap-1 rounded-full border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-500">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              $20 Lifetime Access
            </span>
          </div>

          <h2
            id="course-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-100 sm:text-4xl"
          >
            Becoming a{" "}
            <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              Forex Master
            </span>
          </h2>

          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            A structured Forex education course delivered through recorded HD
            videos designed to help you learn market mechanics, chart structure,
            and risk discipline—with a single one-time fee of{" "}
            <strong className="text-gold-300">$20 USD</strong>.
          </p>

          <ul className="space-y-2.5 text-sm text-slate-300">
            {courseModules.map((mod) => (
              <li key={mod} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                  aria-hidden="true"
                />
                <span>{mod}</span>
              </li>
            ))}
          </ul>

          <div className="glass-light grid gap-3 rounded-2xl p-4 text-xs text-slate-300 sm:grid-cols-3">
            <div>
              <p className="font-semibold text-gold-300">Delivery Method</p>
              <p className="mt-1 text-slate-400">
                Private recorded video access sent via WhatsApp after manual
                payment confirmation.
              </p>
            </div>
            <div>
              <p className="font-semibold text-gold-300">Prerequisites</p>
              <p className="mt-1 text-slate-400">
                No prior trading required; practice on a demo account before
                risking live capital.
              </p>
            </div>
            <div>
              <p className="font-semibold text-gold-300">Access &amp; Terms</p>
              <p className="mt-1 text-slate-400">
                One-time $20 fee for lifetime video access; digital access is
                non-refundable once delivered.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="glass-standard rounded-2xl border-gold-500/30 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  One-Time Enrollment
                </p>
                <p className="mt-1 font-display text-3xl font-bold text-gold-300">
                  $20{" "}
                  <span className="text-sm font-normal text-slate-400">
                    / Lifetime
                  </span>
                </p>
              </div>
              <div className="glass-light flex h-12 w-12 items-center justify-center rounded-xl border-gold-500/30 bg-gold-500/10 text-gold-300">
                <PlaySquare className="h-6 w-6" aria-hidden="true" />
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-xs text-slate-300">
              <p>• 5 structured recorded video modules (self-paced)</p>
              <p>• Lifetime access with zero recurring fees</p>
              <p>• Accepted methods: Binance Pay ID, USDT (TRC-20), or SadaPay</p>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href={siteConfig.premium.courseWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-metallic inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all active:scale-[0.99]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                More Details on WhatsApp
              </a>
              <Link
                href="/signals#payments"
                className="glass-light inline-flex min-h-[42px] w-full items-center justify-center rounded-xl px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-gold-500/45 hover:text-gold-300"
              >
                View Binance / TRC-20 / SadaPay Details
              </Link>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              Educational course only. Completing training does not constitute
              certification or guarantee trading profits.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
