export interface EducationArticle {
  slug: string;
  title: string;
  level: "Beginner" | "Intermediate";
  category: string;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
    exampleNote?: string;
  }[];
  keyTakeaways: string[];
}

export const educationArticles: EducationArticle[] = [
  {
    slug: "understanding-leverage-margin-and-lot-sizing",
    title: "Understanding Leverage, Margin, and Position Sizing",
    level: "Beginner",
    category: "Risk Foundations",
    readingTime: "6 min read",
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    summary:
      "Learn how leverage works mechanically, why margin is not the same as risk, and how to calculate position size from your stop-loss distance.",
    sections: [
      {
        heading: "Leverage Is a Double-Edged Multiplier",
        paragraphs: [
          "Leverage allows a trader to control a larger notional position than the cash deposited in the account. While higher leverage reduces the margin required to open a trade, it does not reduce the risk of loss.",
          "If a position moves against you, losses are calculated on the full notional size of the trade—not just the margin set aside. Without strict position sizing, high leverage can deplete an account rapidly.",
        ],
      },
      {
        heading: "Sizing From Risk First, Not Lot Size First",
        paragraphs: [
          "A disciplined workflow starts by deciding the maximum amount of capital you are willing to lose if a trade idea is invalidated—often expressed as a small percentage of account equity (for example, 0.5% to 1%).",
          "Once you know your dollar risk and your stop-loss distance in pips or points, position size becomes a simple division problem rather than a guess.",
        ],
        exampleNote:
          "Educational example: On a $1,000 hypothetical account risking 1% ($10), a 50-pip stop-loss on a standard USD-quoted pair (~$10 per pip per standard lot) corresponds to 0.02 lots ($0.20 per pip × 50 pips = $10). This is a mathematical illustration, not a trading recommendation.",
      },
    ],
    keyTakeaways: [
      "Separate margin requirement from actual trade risk.",
      "Always define stop-loss invalidation before calculating lot size.",
      "Wider stops require smaller lot sizes to keep dollar risk constant.",
    ],
  },
  {
    slug: "how-to-build-an-honest-trading-journal",
    title: "How to Build an Honest Trading Journal That Actually Improves Decisions",
    level: "Beginner",
    category: "Process & Journaling",
    readingTime: "5 min read",
    publishedAt: "2026-11-14",
    updatedAt: "2026-11-14",
    summary:
      "Why recording losing trades, execution errors, fees, and emotional state matters far more than cherry-picking winning screenshots.",
    sections: [
      {
        heading: "Why Selective Memory Distorts Progress",
        paragraphs: [
          "Saving only winning charts creates an illusion of competence and hides the real cost of impulsive entries, oversized positions, and widened stops.",
          "An honest journal captures every closed trade—including break-evens, full stop-outs, and rule violations—alongside spreads, commissions, and slippage.",
        ],
      },
      {
        heading: "Minimum Fields Every Journal Entry Needs",
        paragraphs: [
          "At minimum, record the date/time, instrument, planned risk in currency and R-multiple, entry/exit reasoning, net result after fees, and whether you followed your written plan.",
          "Reviewing 20 to 30 consecutive trades at a time reveals patterns in your execution that single-trade outcomes cannot show.",
        ],
      },
    ],
    keyTakeaways: [
      "Never omit losing trades or fees from your journal.",
      "Track plan adherence separately from financial outcome.",
      "Evaluate performance over meaningful sample sizes, not one good week.",
    ],
  },
  {
    slug: "market-structure-and-invalidation-levels",
    title: "Market Structure & Invalidation: Knowing When Your Thesis Is Wrong",
    level: "Intermediate",
    category: "Technical Analysis",
    readingTime: "7 min read",
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-20",
    summary:
      "How to use swing highs, swing lows, and multi-timeframe alignment to place logical invalidation levels instead of arbitrary stops.",
    sections: [
      {
        heading: "What Invalidation Actually Means",
        paragraphs: [
          "A stop-loss should not be placed solely because a dollar amount feels comfortable. It should sit at a price level where, if reached, your original market thesis is demonstrably wrong.",
          "If that structural invalidation level is too far away for your risk budget, the disciplined choice is to reduce lot size—or skip the setup entirely.",
        ],
      },
      {
        heading: "Higher Timeframe Context vs. Lower Timeframe Execution",
        paragraphs: [
          "Lower timeframes generate frequent counter-trend swings that look dramatic in isolation. Anchoring your bias to Daily or 4H structure helps distinguish a routine pullback from a genuine trend shift.",
        ],
      },
    ],
    keyTakeaways: [
      "Place stops at structural invalidation, then adjust lot size to fit your risk.",
      "Skipping an unclear setup is an active risk-management decision.",
      "No technical level guarantees price will stop or reverse.",
    ],
  },
  {
    slug: "trading-psychology-drawdown-and-discipline",
    title: "Trading Psychology: Handling Drawdowns Without Revenge Trading",
    level: "Intermediate",
    category: "Psychology & Discipline",
    readingTime: "6 min read",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    summary:
      "Practical rules for stepping back during losing streaks, protecting mental capital, and avoiding emotional over-leveraging.",
    sections: [
      {
        heading: "Drawdowns Are Statistical Reality",
        paragraphs: [
          "Even a sound strategy experiences clusters of losing trades. Expecting smooth, uninterrupted gains sets unrealistic psychological pressure that leads to impulsive sizing.",
        ],
      },
      {
        heading: "Pre-Defined Circuit Breakers",
        paragraphs: [
          "Setting a daily or weekly maximum loss limit—after which you stop trading for the session or week—protects both your capital and your objectivity.",
          "When emotions spike after a loss, stepping away from the screen to review your journal is almost always more productive than immediately looking for another trade.",
        ],
      },
    ],
    keyTakeaways: [
      "Losing streaks are normal; emotional escalation is optional.",
      "Use pre-committed daily/weekly loss limits as circuit breakers.",
      "Reduce risk size during extended drawdowns until execution stabilizes.",
    ],
  },
];

export const glossaryItems = [
  {
    term: "Pip / Point",
    definition:
      "The standard unit of price movement in a currency pair or instrument. For most FX pairs, 1 pip is 0.0001 (0.01 for JPY pairs).",
  },
  {
    term: "Spread",
    definition:
      "The difference between the bid (sell) price and ask (buy) price. Spreads widen during low liquidity and major news releases.",
  },
  {
    term: "Slippage",
    definition:
      "The difference between the expected execution price of an order and the actual fill price, common during fast-moving markets or gaps.",
  },
  {
    term: "R-Multiple",
    definition:
      "A way to measure trade outcomes relative to initial risk (1R). A +2R trade earns twice the initial risk; a -1R trade loses the planned risk.",
  },
  {
    term: "Maximum Drawdown",
    definition:
      "The largest peak-to-trough percentage decline in an account over a specified period.",
  },
  {
    term: "Invalidation Level",
    definition:
      "The price area where a trade thesis is no longer valid, used to determine logical stop-loss placement.",
  },
];

export function getEducationBySlug(slug: string): EducationArticle | undefined {
  return educationArticles.find((article) => article.slug === slug);
}
