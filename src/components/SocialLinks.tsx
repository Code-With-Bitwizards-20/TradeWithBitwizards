import { ExternalLink } from "lucide-react";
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
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.563c-1.108-4.018-3.524-5.982-8.309-6.015-2.915.02-5.125.95-6.57 2.765-1.356 1.699-2.054 4.132-2.078 7.232.024 3.1.722 5.533 2.078 7.232 1.445 1.815 3.655 2.745 6.57 2.765 2.68-.018 4.65-.672 6.022-1.999 1.466-1.418 2.138-3.448 2.054-6.205-.057-1.88-.563-3.368-1.505-4.426-.733-.823-1.716-1.364-2.933-1.618-.055.985-.249 1.946-.579 2.85-.465 1.275-1.148 2.263-2.03 2.938-1.015.777-2.297 1.158-3.71 1.103-1.26-.049-2.362-.497-3.186-1.296-.834-.809-1.293-1.894-1.293-3.055 0-1.213.491-2.321 1.383-3.12.874-.783 2.08-1.216 3.394-1.218h.06c.968.005 1.886.178 2.735.513-.125-1.245-.543-2.192-1.25-2.826-.757-.68-1.84-1.03-3.22-1.04-1.529-.01-2.811.467-3.707 1.379l-1.454-1.428c1.274-1.297 3.046-1.984 5.174-1.97 1.91.013 3.462.551 4.614 1.598 1.266 1.15 1.932 2.827 1.98 4.989.008.384.002.771-.017 1.157 1.484.5 2.725 1.347 3.635 2.515 1.214 1.56 1.86 3.606 1.918 6.082.094 3.342-.768 5.915-2.562 7.65-1.737 1.68-4.18 2.543-7.468 2.566Zm-2.57-9.662c-1.545 0-2.671.88-2.671 2.138 0 .616.245 1.186.69 1.606.453.428 1.072.674 1.787.702 1.816.071 3.368-.934 3.854-3.686a6.48 6.48 0 0 0-3.66-.76Z" />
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
                className="glass-light inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-all hover:-translate-y-0.5 hover:border-gold-500/50 hover:text-gold-300"
              >
                <PlatformIcon platform={social.platform} />
              </a>
            ) : (
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Trade With BitWizards on ${social.label} (opens in a new tab)`}
                className="glass-light inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-gold-500/50 hover:text-gold-300"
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
