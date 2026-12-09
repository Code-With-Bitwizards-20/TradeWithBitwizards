"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";

const faqItems = [
  {
    q: "How do I join the Free WhatsApp Signals Channel?",
    a: "Click any 'Join Free Signals' button on the site to open our official WhatsApp Channel. It is completely free to follow.",
  },
  {
    q: "What are the two ways to join the Premium Group?",
    a: "Method 1: Register a new Exness or XM account (or link an existing account via IB change) using our partner codes jq8rmoer3e (Exness) or YXBX7 (XM) and message us your account ID on WhatsApp. Method 2: Pay $10 USD or 2,500 PKR monthly via Binance ID, USDT (TRC-20), or SadaPay.",
  },
  {
    q: "What is included in the $20 Becoming a Forex Master Course?",
    a: "It is an international-level recorded video course covering forex & gold foundations, market structure, multi-timeframe analysis, risk management, and trading psychology with lifetime access for a one-time $20 fee. Message us on WhatsApp for full enrollment details.",
  },
  {
    q: "Do you guarantee profits or fixed monthly returns?",
    a: "No. Leveraged forex and CFD trading carries substantial risk of loss. All signals, commentary, and courses are strictly educational and informational—never guaranteed returns.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqItems.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="card-obsidian overflow-hidden rounded-2xl transition-colors hover:border-gold-500/35"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-display text-sm font-semibold text-slate-100 sm:text-base">
                {item.q}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-gold-300 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
