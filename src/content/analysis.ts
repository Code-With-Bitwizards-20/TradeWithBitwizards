export interface AnalysisNote {
  slug: string;
  title: string;
  instrument: string;
  timeframe: string;
  publishedAt: string;
  updatedAt: string;
  isIllustrativeExample: boolean;
  summary: string;
  context: string[];
  scenarios: {
    label: string;
    condition: string;
    invalidation: string;
  }[];
  riskContext: string;
  tags: string[];
}

export const analysisNotes: AnalysisNote[] = [
  {
    slug: "xauusd-higher-timeframe-structure-study",
    title: "XAU/USD Higher-Timeframe Structure & Session Liquidity Study",
    instrument: "XAU/USD",
    timeframe: "Daily / 4H",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    isIllustrativeExample: true,
    summary:
      "An illustrative structural breakdown showing how to map weekly swing zones, session volatility windows, and invalidation criteria before a trading session begins.",
    context: [
      "This note is an illustrative editorial example demonstrating how Trade With BitWizards documents market context. It does not reference live market prices and is not a signal or instruction to trade.",
      "In gold (XAU/USD) analysis, separating higher-timeframe directional bias from intraday noise helps prevent reactive decision-making around major New York and London overlaps.",
      "Rather than predicting exact price targets, a disciplined preparation workflow identifies structural reference zones where buyer or seller conviction previously shifted, alongside clear invalidation conditions.",
    ],
    scenarios: [
      {
        label: "Continuation Scenario (Educational)",
        condition:
          "Higher-timeframe structure remains intact when pullbacks respect prior demand zones on a 4H closing basis with controlled volatility.",
        invalidation:
          "A decisive 4H close below the prior structural higher-low invalidates the continuation thesis and shifts focus back to range reassessment.",
      },
      {
        label: "Mean-Reversion / Range Scenario (Educational)",
        condition:
          "Failure to sustain momentum above prior session highs ahead of major US macro releases often leads to rotation back toward equilibrium.",
        invalidation:
          "Sustained acceptance outside the range boundary after scheduled news volatility settles.",
      },
    ],
    riskContext:
      "Gold exhibits wider intraday volatility and spread expansion during US CPI, NFP, and FOMC announcements. Position sizing should always account for wider stop distances rather than using fixed lot sizes.",
    tags: ["XAU/USD", "Market Structure", "Session Planning"],
  },
  {
    slug: "eurusd-macro-yield-spread-framework",
    title: "EUR/USD Macro Context: Reading Central Bank Expectations & Range Boundaries",
    instrument: "EUR/USD",
    timeframe: "Daily / 1H",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-26",
    isIllustrativeExample: true,
    summary:
      "An educational walkthrough on pairing interest-rate expectation shifts with clean technical range boundaries on EUR/USD.",
    context: [
      "This editorial sample illustrates how macro drivers and technical levels are combined in educational commentary. No live quotes or trade recommendations are provided.",
      "EUR/USD frequently responds to shifts in relative policy expectations between the Federal Reserve and the European Central Bank, particularly around inflation prints and rate-decision press conferences.",
      "Before marking intraday levels, reviewing the weekly range and upcoming high-impact calendar events reduces the risk of entering positions immediately before scheduled liquidity shocks.",
    ],
    scenarios: [
      {
        label: "Range Expansion Study",
        condition:
          "Clean break and retest of a multi-day consolidation boundary supported by aligned macro catalyst.",
        invalidation:
          "Immediate rejection back inside the prior range on the following 1H or 4H close.",
      },
      {
        label: "Range Rotation Study",
        condition:
          "Low-conviction probes at range extremes without follow-through during quiet Asian or pre-London hours.",
        invalidation:
          "High-volume London or New York session expansion through the range extreme.",
      },
    ],
    riskContext:
      "Lower-volatility currency pairs can still gap or experience slippage during central-bank rate announcements. Avoid assuming stop-loss orders will always fill at the exact requested price during fast markets.",
    tags: ["EUR/USD", "Macro Context", "Event Risk"],
  },
  {
    slug: "dxy-correlation-checklist-for-major-pairs",
    title: "DXY Correlation Checklist: Avoiding Hidden Double Exposure",
    instrument: "DXY",
    timeframe: "Daily",
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-15",
    isIllustrativeExample: true,
    summary:
      "How monitoring the US Dollar Index (DXY) helps traders recognize correlated USD exposure across multiple open positions.",
    context: [
      "This is an educational example focused on portfolio-level risk awareness rather than a directional call on the US Dollar.",
      "A common mistake among developing traders is risking 1% on EUR/USD, 1% on GBP/USD, and 1% on XAU/USD simultaneously in the same USD direction—effectively concentrating 3% risk on a single macro theme.",
      "Checking DXY structure alongside individual pairs helps clarify whether multiple setups represent independent ideas or one correlated Dollar bet.",
    ],
    scenarios: [
      {
        label: "Aligned USD Strength Study",
        condition:
          "DXY holding above key weekly support while USD-quoted pairs face resistance.",
        invalidation:
          "DXY breaking below weekly structural support, warranting reduced USD-long exposure.",
      },
    ],
    riskContext:
      "Correlation is not static; during risk-off shocks or commodity-specific drivers, gold and individual currencies can decouple from DXY temporarily.",
    tags: ["DXY", "Correlation", "Portfolio Risk"],
  },
];

export function getAnalysisBySlug(slug: string): AnalysisNote | undefined {
  return analysisNotes.find((note) => note.slug === slug);
}
