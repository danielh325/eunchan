import { Link } from "react-router-dom";
import { site } from "@/data/content";

export default function Wordmark() {
  return (
    <Link to="/" aria-label={site.name} className="inline-flex items-center gap-2.5 whitespace-nowrap font-sans text-[15px] font-medium text-foreground">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
        <rect width="24" height="24" rx="5" fill="hsl(var(--primary))" />
        <text x="12" y="15.7" textAnchor="middle" fill="hsl(var(--primary-foreground))" fontFamily="Geist, system-ui, sans-serif" fontSize="9" fontWeight="600">EH</text>
      </svg>
      <span>{site.name}</span>
    </Link>
  );
}
