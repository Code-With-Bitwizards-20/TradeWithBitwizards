# Trade With BitWizards

An independent trading-journey, educational market-analysis, and risk-management website built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **Motion for React**.

> **Brand Separation:** Trade With BitWizards is completely separate from Code With BitWizards. Do not mix identities, domains, analytics, or contact channels.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, React Server Components by default)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** `motion` (`motion/react`) with `MotionConfig reducedMotion="user"`
- **Icons:** `lucide-react`
- **Content:** Typed local content files in `src/content/`

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and adjust values if needed:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Run lint, type-check, and production build:
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   ```

---

## Content & Configuration Workflow

- **Central Site Config:** `src/config/site.ts` holds contact details (`tradewithbitwizards@gmail.com`, `+923496274499`, `https://wa.me/923496274499`), navigation, feature flags, and risk disclosures.
- **Social Profiles:** Global social links are centralized in `src/config/site.ts` and rendered by shared components. Update confirmed profile URLs in that single location.
- **Market Analysis Notes:** `src/content/analysis.ts`
- **Education Articles & Glossary:** `src/content/education.ts`
- **Trading Journal:** `src/content/journal.ts` (intentionally empty until genuine owner-verified records are added)
- **Blog / Insights:** `src/content/blog.ts`
- **External Resources:** `src/content/resources.ts`
- **Brand Assets:** Place the supplied logo/social kit files in `public/brand/` when ready and update `src/components/BrandMark.tsx`.

---

## Environment Variables

See `.env.example` for all supported variables:

- `NEXT_PUBLIC_SITE_URL` — Set to the production URL (`https://tradewithbitwizards.vercel.app` by default here), then replace it with your custom domain after connecting one in Vercel. This value is used for canonical links, social metadata, `robots.txt`, and `sitemap.xml`.
- `NEXT_PUBLIC_CONTACT_EMAIL` — Public contact email.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp number digits.
- `NEXT_PUBLIC_PARTNERS_ENABLED` — Keep `false` until affiliate partners, links, and legal clearance are confirmed.
- `NEXT_PUBLIC_PERFORMANCE_CLAIMS_ENABLED` — Keep `false` until an independently verifiable track record and full methodology are published.
- `NEXT_PUBLIC_LIVE_MARKET_DATA_ENABLED` — Keep `false` unless a licensed server-side market data provider is configured.

Never prefix private API keys with `NEXT_PUBLIC_`.

---

## Vercel Deployment & Commercial Licensing Note

> **Important Hosting Compliance Note:** Vercel's **Hobby** tier is restricted to personal, non-commercial use. Because Trade With BitWizards may operate as a business or include affiliate/commercial links in the future, assess **Vercel Pro** (listed at USD $20/month, subject to change, taxes, and usage charges—verify current terms on Vercel's pricing page) or another commercially permitted host before launch.

### Steps to Deploy to Vercel
1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Vercel, click **Add New Project** and import the repository (Framework Preset: **Next.js**, Root Directory: `./`).
3. Configure **Preview** and **Production** environment variables in Vercel Project Settings (keep secrets out of Git).
4. Deploy a **Preview** build first and verify all routes, mobile drawer, calculator, and disclosures.
5. The suggested Vercel URL is `https://tradewithbitwizards.vercel.app`. Once you connect a custom domain under **Settings → Domains**, update `NEXT_PUBLIC_SITE_URL` to that live `https://` domain and redeploy to Production.

---

## Pre-Launch Owner & Compliance Checklist

- [ ] Register and configure the live website domain (`NEXT_PUBLIC_SITE_URL`).
- [ ] Supply exact verified social handles/URLs in `src/config/site.ts`.
- [ ] Copy brand-kit image files into `public/brand/` and wire primary logo in `BrandMark.tsx`.
- [ ] Decide whether public analysis will remain free or have paid tiers (paid services are disabled by default).
- [ ] Confirm whether signals, mentorship, courses, or trading journal entries are genuinely offered.
- [ ] Obtain qualified legal review of all draft legal pages (`/risk-disclosure`, `/disclaimer`, `/affiliate-disclosure`, `/privacy-policy`, `/cookie-policy`, `/terms`, `/methodology`).
- [ ] **Pakistan-specific legal review:** Before promoting any offshore FX/CFD brokers, referral links, or payment routes to Pakistan-based audiences, obtain qualified local legal advice.
- [ ] Only enable `/partners` after written broker approval, verified territory permissions, and adjacent plain-language affiliate disclosures.
- [ ] Only enable performance/accuracy claims (such as any win-rate figure) with complete, independently verifiable trade records and full methodology disclosure.
