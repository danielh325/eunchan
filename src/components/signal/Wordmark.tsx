import type { MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { site } from "@/data/content";
import { updateFromScroll } from "./store";

type WordmarkProps = { onNavigate?: () => void };

export default function Wordmark({ onNavigate }: WordmarkProps) {
  const { pathname } = useLocation();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    if (pathname !== "/") return;
    event.preventDefault();
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    updateFromScroll();
  };

  return (
    <Link to="/" aria-label={site.name} onClick={handleClick} className="inline-flex whitespace-nowrap font-sans text-[15px] font-medium tracking-[-0.01em] text-foreground">
      {site.name}
    </Link>
  );
}
