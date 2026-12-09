"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-gold-500 via-gold-300 to-emerald-500"
    />
  );
}

interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function FadeInSection({
  children,
  className = "",
  delay = 0,
}: FadeInSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroReveal({
  children,
  className = "",
  delay = 0,
}: FadeInSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`card-obsidian relative overflow-hidden transition-colors duration-200 hover:border-gold-500/40 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(229, 185, 92, 0.13), transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Purely decorative abstract market-structure SVG motif.
 * Contains no prices, tickers, or performance claims.
 */
export function ChartLineMotif() {
  return (
    <div
      className="card-obsidian relative overflow-hidden rounded-2xl p-5 shadow-2xl sm:p-6"
      aria-hidden="true"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-gold-500/80" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
            Structure &amp; Risk Framework
          </span>
        </div>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-500">
          Illustrative Motif
        </span>
      </div>

      <svg
        viewBox="0 0 420 180"
        className="h-40 w-full sm:h-44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="twb-line-grad" x1="0" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4A13E" />
            <stop offset="60%" stopColor="#F7D788" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id="twb-area-grad" x1="0" y1="0" x2="0" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4A13E" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </linearGradient>
        </defs>

        <line x1="0" y1="36" x2="420" y2="36" stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" />
        <line x1="0" y1="90" x2="420" y2="90" stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" />
        <line x1="0" y1="144" x2="420" y2="144" stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" />

        <path
          d="M12 136 L68 118 L112 128 L164 88 L216 102 L268 62 L318 74 L368 42 L408 32 L408 172 L12 172 Z"
          fill="url(#twb-area-grad)"
        />

        <motion.path
          d="M12 136 L68 118 L112 128 L164 88 L216 102 L268 62 L318 74 L368 42 L408 32"
          stroke="url(#twb-line-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />

        {[
          { cx: 164, cy: 88 },
          { cx: 268, cy: 62 },
          { cx: 368, cy: 42 },
        ].map((pt, idx) => (
          <motion.circle
            key={idx}
            cx={pt.cx}
            cy={pt.cy}
            r="4.5"
            fill="#070D1B"
            stroke="#F7D788"
            strokeWidth="2"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.45 + idx * 0.2, duration: 0.35 }}
          />
        ))}
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-[11px] sm:gap-3 sm:text-xs">
        <div>
          <p className="text-slate-400">Context</p>
          <p className="mt-0.5 font-medium text-slate-100">Higher-TF Bias</p>
        </div>
        <div>
          <p className="text-slate-400">Invalidation</p>
          <p className="mt-0.5 font-medium text-gold-300">Before Entry</p>
        </div>
        <div>
          <p className="text-slate-400">Sizing</p>
          <p className="mt-0.5 font-medium text-emerald-500">Fixed % Risk</p>
        </div>
      </div>
    </div>
  );
}
