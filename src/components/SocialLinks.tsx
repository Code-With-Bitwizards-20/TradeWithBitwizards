import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

export function SocialLinks() {
  return (
    <nav aria-label="Social media profiles">
      <ul className="flex flex-wrap gap-2">
        {siteConfig.socialLinks.map((social) => (
          <li key={social.platform}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit our ${social.label} profile (opens in a new tab)`}
              className="glass-light inline-flex min-h-10 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-gold-500/45 hover:text-gold-300"
            >
              {social.label}
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
