"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";

const faqItems = [
  {
    q: "How do I join the Free WhatsApp Signals Channel?",
    a: "Click any 'Free Signals Channel' button on the website to open our official WhatsApp Channel. It is completely free to follow.",
  },
  {
    q: "What are the two ways to join the Premium Group?",
    a: "Method 1 (where eligible under local rules): Register a new Exness or XM account—or link an existing account via IB change—using Exness code jq8rmoer3e or XM code YXBX7 and send your account ID on WhatsApp for verification. Method 2: Subscribe directly for $10 USD or 2,500 PKR monthly via Binance Pay ID, USDT (TRC-20 network), or SadaPay.",
  },
  {
    q: "What is included in the $20 Becoming a Forex Master Course?",
    a: "It is a structured Forex education course covering five recorded video modules: market foundations, higher-timeframe market structure, multi-timeframe top-down analysis, risk management, and trading psychology/journaling. Access is delivered via WhatsApp after manual payment confirmation for a one-time $20 fee.",
  },
  {
    q: "Do you guarantee profits or fixed monthly returns?",
    a: "No. Leveraged forex and CFD trading carries substantial risk of loss. All market analysis, signals, and educational courses are strictly informational and educational—never guaranteed returns.",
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
            className="glass-standard overflow-hidden rounded-2xl transition-colors hover:border-gold-500/35"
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
