import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center gap-3 rounded-lg py-1 pr-1 transition-opacity hover:opacity-95"
      aria-label={`${siteConfig.brand.name} — Home`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-500/35 bg-navy-900 p-1 shadow-[0_0_20px_rgba(212,161,62,0.16)] transition-colors group-hover:border-gold-300/60">
        <Image
          src={siteConfig.brand.primaryLogoPath}
          alt={siteConfig.brand.name}
          width={40}
          height={40}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-base font-bold tracking-tight text-slate-100 sm:text-lg">
            Trade With{" "}
            <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              BitWizards
            </span>
          </span>
          <span className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
            Signals &amp; Education
          </span>
        </span>
      )}
    </Link>
  );
}
