import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TableHTMLAttributes,
} from "react";

interface GlassProps {
  children: ReactNode;
  className?: string;
}

export function PremiumGlass({ children, className = "" }: GlassProps) {
  return (
    <div className={`glass-premium glass-specular rounded-3xl ${className}`}>
      {children}
    </div>
  );
}

export function FloatingGlassCard({ children, className = "" }: GlassProps) {
  return (
    <div
      className={`glass-standard rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/40 ${className}`}
    >
      {children}
    </div>
  );
}

export function GlassPanel({ children, className = "" }: GlassProps) {
  return (
    <div className={`glass-standard rounded-2xl p-6 sm:p-8 ${className}`}>
      {children}
    </div>
  );
}

export function GlassBadge({
  children,
  tone = "gold",
  className = "",
}: {
  children: ReactNode;
  tone?: "gold" | "emerald" | "silver";
  className?: string;
}) {
  const toneClasses =
    tone === "emerald"
      ? "border-emerald-500/35 bg-emerald-500/12 text-emerald-500"
      : tone === "silver"
        ? "border-white/15 bg-white/[0.05] text-slate-100"
        : "border-gold-500/35 bg-gold-500/12 text-gold-300";

  return (
    <span
      className={`glass-light inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${toneClasses} ${className}`}
    >
      {children}
    </span>
  );
}

export function GlassStatCard({
  label,
  value,
  sublabel,
  icon,
}: {
  label: string;
  value: string;
  sublabel?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="glass-standard flex items-center gap-3.5 rounded-2xl px-4 py-3.5 transition-colors hover:border-gold-500/35">
      {icon && (
        <div className="glass-light flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-gold-300">
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wider text-slate-400">
          {label}
        </p>
        <p className="truncate font-display text-sm font-semibold text-slate-100">
          {value}
        </p>
        {sublabel && (
          <p className="truncate text-[11px] text-slate-400">{sublabel}</p>
        )}
      </div>
    </div>
  );
}

export function GlassPricingCard({
  children,
  featured = false,
  className = "",
}: {
  children: ReactNode;
  featured?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col justify-between rounded-3xl p-6 transition-all duration-200 hover:-translate-y-0.5 sm:p-8 ${
        featured
          ? "glass-premium glass-specular border-gold-500/40"
          : "glass-standard hover:border-gold-500/35"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function GlassButton({
  children,
  variant = "secondary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "gold" | "emerald" | "secondary";
}) {
  const variantClasses =
    variant === "gold"
      ? "btn-gold-metallic"
      : variant === "emerald"
        ? "border border-emerald-500/45 bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/25"
        : "glass-light text-slate-100 hover:border-gold-500/45 hover:text-gold-300";

  return (
    <button
      {...props}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.99] disabled:opacity-60 ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
}

export function GlassFormField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium uppercase tracking-wider text-slate-300"
      >
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p className="mt-1.5 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function GlassInput({
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`glass-light min-h-[44px] w-full rounded-xl px-3.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-gold-500/60 focus:outline-none ${className}`}
    />
  );
}

export function GlassSelect({
  className = "",
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`glass-light min-h-[44px] w-full rounded-xl px-3.5 text-sm text-slate-100 focus:border-gold-500/60 focus:outline-none ${className}`}
    >
      {children}
    </select>
  );
}

export function GlassTable({
  children,
  className = "",
  ...props
}: TableHTMLAttributes<HTMLTableElement> & { children: ReactNode }) {
  return (
    <div className="glass-standard overflow-x-auto rounded-2xl">
      <table {...props} className={`w-full text-left text-sm ${className}`}>
        {children}
      </table>
    </div>
  );
}
