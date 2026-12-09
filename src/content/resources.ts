export interface ResourceItem {
  name: string;
  category: "Charting" | "Economic Calendar" | "Education & Reference" | "Central Banks";
  url: string;
  description: string;
  note: string;
}

export const externalResources: ResourceItem[] = [
  {
    name: "TradingView",
    category: "Charting",
    url: "https://www.tradingview.com/",
    description:
      "Multi-asset charting platform used for higher-timeframe structure mapping and technical study.",
    note: "External third-party platform. Trade With BitWizards is not affiliated with TradingView.",
  },
  {
    name: "Forex Factory Calendar",
    category: "Economic Calendar",
    url: "https://www.forexfactory.com/calendar",
    description:
      "Widely used macroeconomic release calendar with time-zone settings and impact filters.",
    note: "Always verify your local time zone before scheduled high-impact news.",
  },
  {
    name: "Investing.com Economic Calendar",
    category: "Economic Calendar",
    url: "https://www.investing.com/economic-calendar/",
    description:
      "Global economic event schedule covering central bank decisions, CPI, GDP, and employment data.",
    note: "External link; subject to provider terms.",
  },
  {
    name: "Federal Reserve (FOMC)",
    category: "Central Banks",
    url: "https://www.federalreserve.gov/",
    description:
      "Primary source for US monetary policy statements, FOMC meeting calendars, and economic projections.",
    note: "Official primary source for USD macro events.",
  },
  {
    name: "BabyPips School of Pipsology",
    category: "Education & Reference",
    url: "https://www.babypips.com/learn/forex",
    description:
      "Well-known foundational reference for beginner forex terminology and mechanics.",
    note: "External educational resource.",
  },
];
