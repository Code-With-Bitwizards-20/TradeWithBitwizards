export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description: string }[];
}

export interface SocialLink {
  platform: string;
  label: string;
  href: string;
}

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
  process.env.VERCEL_URL?.trim();
const siteUrl =
  rawSiteUrl && rawSiteUrl.length > 0
    ? rawSiteUrl.replace(/\/+$/, "")
    : vercelUrl
      ? `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`
      : "https://tradewithbitwizards.vercel.app";

const rawEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "tradewithbitwizards@gmail.com";
const rawWhatsapp = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "923496274499"
).replace(/[^\d]/g, "");

export const siteConfig = {
  brand: {
    name: "Trade With BitWizards",
    shortName: "TWB",
    tagline: "Trade Smart. Analyze Deep. Grow Consistently.",
    description:
      "Trade With BitWizards delivers structured Forex and Gold (XAUUSD) market analysis, educational commentary, signal channels, and risk-first trading education.",
    experienceNote:
      "Founder-provided background: active in the trading community since 2023 with approximately 3 years of personal trading experience (self-reported; not a guarantee or proof of performance).",
    independenceNotice:
      "Trade With BitWizards is an independent trading, market-analysis, and education brand, separate from Code With BitWizards.",
    primaryLogoPath: "/media/logo-emblem.webp",
    emblemLogoPath: "/media/logo-emblem.webp",
  },
  siteUrl,
  isPlaceholderDomain: siteUrl.includes("YOUR-DOMAIN.example"),
  contact: {
    email: rawEmail,
    emailHref: `mailto:${rawEmail}`,
    phoneDisplay: "+92 349 6274499",
    phoneHref: "tel:+923496274499",
    whatsappNumber: rawWhatsapp,
    whatsappUrl: `https://wa.me/${rawWhatsapp}`,
    whatsappChannelUrl:
      "https://whatsapp.com/channel/0029VbEMl0k6RGJ9qPo8qx0S",
  },
  partners: {
    exness: {
      name: "Exness",
      partnerCode: "jq8rmoer3e",
      webUrl: "https://one.toexness.com/a/jq8rmoer3e",
      mobileUrl: "https://one.toexness.com/a/jq8rmoer3e?platform=mobile",
      qrImage: "/media/exness-qr.webp",
      tutorialVideoMp4: "/media/exness-ib-tutorial.mp4",
      tutorialVideoWebm: "/media/exness-ib-tutorial.webm",
      tutorialTitle: "How to Change Your Exness IB / Partner Code (Urdu/Hindi)",
    },
    xm: {
      name: "XM",
      partnerCode: "YXBX7",
      webUrl: "https://affs.click/EG17n",
      tutorialVideoMp4: "/media/xm-account-tutorial.mp4",
      tutorialVideoWebm: "/media/xm-account-tutorial.webm",
      tutorialTitle: "How to Create an XM Account & Link Partner Code (Urdu/Hindi)",
    },
  },
  premium: {
    monthlyUsd: "$10 / month",
    monthlyPkr: "2,500 PKR / month",
    coursePrice: "$20 Lifetime",
    courseTitle: "Becoming a Forex Master — Recorded Video Course",
    courseWhatsappUrl:
      "https://wa.me/923496274499?text=Hi%2C%20I%20would%20like%20more%20details%20about%20the%20%2420%20Lifetime%20Forex%20Master%20Course.",
    paymentMethods: {
      binanceId: "848831381",
      trc20Address: "TAPpV1pjhdMSoKJAH82MTRdNszePHzVN4g",
      trc20QrImage: "/media/trc20-qr.webp",
      sadapayAccount: "03496274499",
      sadapayIban: "PK39SADA0000003496274499",
    },
  },
  ecosystem: {
    codeWithBitwizardsUrl: "https://code-with-bitwizards.vercel.app/",
  },
  features: {
    // Keep unverified performance/win-rate claims disabled until independently verified records exist.
    performanceClaimsEnabled: false,
    // Enabled with owner-supplied Exness & XM partner links/codes and adjacent disclosures.
    partnersEnabled: true,
    // Enabled with owner-confirmed free WhatsApp channel & Premium Group joining methods.
    signalsEnabled: true,
    liveMarketDataEnabled: process.env.NEXT_PUBLIC_LIVE_MARKET_DATA_ENABLED === "true",
    testimonialsEnabled: false,
  },
  socialLinks: [
    {
      platform: "youtube",
      label: "YouTube",
      href: "https://www.youtube.com/@TradeWithBitwizards",
    },
    {
      platform: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61598175179034",
    },
    {
      platform: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/tradewithbitwizards_fx/",
    },
    {
      platform: "threads",
      label: "Threads",
      href: "https://www.threads.com/@tradewithbitwizards_fx",
    },
    {
      platform: "x",
      label: "X",
      href: "https://x.com/BitwizardsFX",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/trade-with-bitwizards-7b1164455/",
    },
    {
      platform: "tiktok",
      label: "TikTok",
      href: "https://www.tiktok.com/@trade_with_bitwizards",
    },
    {
      platform: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/923496274499",
    },
    {
      platform: "whatsapp-channel",
      label: "Free Signals Channel",
      href: "https://whatsapp.com/channel/0029VbEMl0k6RGJ9qPo8qx0S",
    },
  ] as SocialLink[],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Signals & VIP", href: "/signals" },
    { label: "Partners", href: "/partners" },
    { label: "Analysis", href: "/analysis" },
    {
      label: "Learn",
      href: "/education",
      children: [
        {
          label: "Education Hub",
          href: "/education",
          description: "Structured beginner-to-intermediate guides and glossary.",
        },
        {
          label: "Risk Management",
          href: "/risk-management",
          description: "Position sizing, leverage mechanics, and risk calculator.",
        },
        {
          label: "Trading Journal",
          href: "/journal",
          description: "Transparent trade-logging standards and records.",
        },
        {
          label: "Resources",
          href: "/resources",
          description: "External calendars, charting platforms, and macro sources.",
        },
        {
          label: "Insights & Blog",
          href: "/blog",
          description: "Long-form essays on process and trading psychology.",
        },
      ],
    },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  legalLinks: [
    { label: "Risk Disclosure", href: "/risk-disclosure" },
    { label: "General Disclaimer", href: "/disclaimer" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { label: "Methodology", href: "/methodology" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Terms of Use", href: "/terms" },
  ],
  disclosures: {
    riskWarning:
      "High-Risk Warning: Leveraged forex and CFD trading carries a high level of risk and may not be suitable for all investors. Leverage magnifies both potential gains and potential losses, and you may lose some or all of the money you place at risk. Content and signals shared by Trade With BitWizards are for educational and informational purposes only and do not guarantee profits or constitute personalized financial advice.",
    notRegulatedNotice:
      "Trade With BitWizards is not a licensed broker, regulated investment adviser, or portfolio manager.",
  },
} as const;

export function getVisibleNavigation(): NavItem[] {
  return siteConfig.navigation;
}
