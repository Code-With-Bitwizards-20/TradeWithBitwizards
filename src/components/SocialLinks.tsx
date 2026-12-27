import { ExternalLink, Radio } from "lucide-react";
import { siteConfig } from "@/config/site";

function PlatformIcon({ platform }: { platform: string }) {
  switch (platform) {
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3.01 3.01 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.52 9.38.52 9.38.52s7.5 0 9.38-.52a3.01 3.01 0 0 0 2.12-2.13A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12c-.29-.04-1.3-.12-2.47-.12-2.45 0-4.12 1.49-4.12 4.24v2.36H7.44v3.2h2.76V22h3.3Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "threads":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12a7 7 0 1 0-2.05 4.95" />
          <path d="M16 12c0-2.4-1.6-4-4-4-2.2 0-3.8 1.5-3.8 3.6 0 2.1 1.5 3.6 3.7 3.6 1.9 0 3.2-1.1 3.5-2.8.2-1 .1-2.1-.4-3.1-.7-1.4-2.1-2.2-3.9-2.2" />
          <path d="M16 12v1.6a2.4 2.4 0 0 0 4.8 0V12" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5a2.48 2.48 0 1 0 0 4.96 2.48 2.48 0 0 0 0-4.96ZM3 9h3.96v12H3V9Zm6.6 0h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-3.96v-5.63c0-1.34-.02-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V21H9.6V9Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2 6.34 6.34 0 0 0 9.49 21.5a6.34 6.34 0 0 0 6.34-6.34V8.76a8.2 8.2 0 0 0 4.76 1.52V6.82a4.84 4.84 0 0 1-1-.13Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.94 9.94 0 0 0-8.48 15.13L2.5 21.5l4.52-1.18A9.94 9.94 0 1 0 12.04 2Zm0 18.2a8.22 8.22 0 0 1-4.19-1.15l-.3-.18-2.68.7.72-2.61-.2-.31a8.26 8.26 0 1 1 6.65 3.55Zm4.53-6.18c-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.41-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.17-.48-.29Z" />
        </svg>
      );
    case "whatsapp-channel":
      return <Radio className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />;
    default:
      return <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

export function SocialLinks({ variant = "pills" }: { variant?: "pills" | "icons" }) {
  return (
    <nav aria-label="Official Trade With BitWizards social media profiles">
      <ul className="flex flex-wrap gap-2">
        {siteConfig.socialLinks.map((social) => (
          <li key={social.platform}>
            {variant === "icons" ? (
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Trade With BitWizards on ${social.label} (opens in a new tab)`}
                title={social.label}
                className={`glass-light inline-flex h-10 w-10 items-center justify-center rounded-xl transition-all hover:-translate-y-0.5 ${
                  social.platform === "whatsapp" || social.platform === "whatsapp-channel"
                    ? "border-emerald-500/35 text-emerald-500 hover:border-emerald-500/70"
                    : "text-slate-300 hover:border-gold-500/50 hover:text-gold-300"
                }`}
              >
                <PlatformIcon platform={social.platform} />
              </a>
            ) : (
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Trade With BitWizards on ${social.label} (opens in a new tab)`}
                className={`glass-light inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all hover:-translate-y-0.5 ${
                  social.platform === "whatsapp" || social.platform === "whatsapp-channel"
                    ? "border-emerald-500/35 text-emerald-500 hover:border-emerald-500/70"
                    : "text-slate-300 hover:border-gold-500/50 hover:text-gold-300"
                }`}
              >
                <PlatformIcon platform={social.platform} />
                <span>{social.label}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
