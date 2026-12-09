export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  summary: string;
  body: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-process-comes-before-predictions",
    title: "Why Process Comes Before Market Predictions",
    category: "Trading Philosophy",
    author: "Trade With BitWizards Editorial",
    publishedAt: "2026-11-18",
    updatedAt: "2026-11-18",
    readingTime: "4 min read",
    summary:
      "Markets are uncertain by nature. Shifting focus from predicting every candle to executing a repeatable risk and review routine.",
    body: [
      "Newer market participants often spend nearly all their energy searching for a setup that never loses. Over roughly three years of studying and trading markets, one lesson stands out above the rest: certainty does not exist in live price action.",
      "What a trader can actually control is preparation before the session, position sizing relative to stop-loss distance, adherence to invalidation rules, and honest post-trade review.",
      "Trade With BitWizards was created to document that disciplined process openly—without hype, guaranteed outcomes, or misleading screenshots.",
    ],
  },
  {
    slug: "avoiding-the-high-win-rate-trap",
    title: "Avoiding the High Win-Rate Trap: Reward-to-Risk and Expectancy",
    category: "Risk & Expectancy",
    author: "Trade With BitWizards Editorial",
    publishedAt: "2026-11-29",
    updatedAt: "2026-11-29",
    readingTime: "5 min read",
    summary:
      "Why a headline win-rate number means nothing on its own without average win, average loss, fees, and maximum drawdown.",
    body: [
      "Win rate is one of the most misunderstood numbers in retail trading. A strategy can win frequently by taking tiny profits and letting losses run—until a single adverse move erases weeks of gains.",
      "Meaningful evaluation requires looking at the full picture: measurement period, sample size, average win versus average loss, spreads, commissions, slippage, and maximum drawdown.",
      "That is why Trade With BitWizards refuses to publish unverified accuracy claims and documents full evaluation criteria on our Methodology page.",
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
