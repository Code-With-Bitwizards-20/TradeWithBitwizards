import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import { MotionProvider, ScrollProgressBar } from "@/components/MotionPrimitives";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brand.name} — Forex Signals, Market Analysis & Education`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteConfig.brand.description,
  keywords: [
    "Trade With BitWizards",
    "forex signals",
    "free WhatsApp forex signals",
    "XAUUSD gold analysis",
    "forex trading course",
    "risk management calculator",
    "Exness IB partner",
    "XM partner code",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.brand.name,
    title: `${siteConfig.brand.name} — Forex Signals, Market Analysis & Education`,
    description: siteConfig.brand.description,
    url: siteConfig.siteUrl,
    images: [
      {
        url: "/media/Trade%20With%20BitWizards%20Neon%20Trading%20Kit-2.webp",
        width: 1024,
        height: 682,
        alt: "Trade With BitWizards — Forex & Gold Analysis, Signals & Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brand.name} — Forex Signals, Market Analysis & Education`,
    description: siteConfig.brand.description,
    images: ["/media/Trade%20With%20BitWizards%20Neon%20Trading%20Kit-2.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-navy-950 text-slate-100 selection:bg-gold-500/30 selection:text-gold-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-gold-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-950"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <ScrollProgressBar />
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
