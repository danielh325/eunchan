import type { MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { site } from "@/data/content";
import LogoMark from "./LogoMark";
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
    <Link to="/" aria-label={site.name} onClick={handleClick} className="inline-flex min-h-11 items-center gap-2 sm:gap-2.5 whitespace-nowrap text-[17px] font-extrabold tracking-[-0.03em] text-heading">
      <LogoMark className="h-[15px] w-auto sm:h-[18px] shrink-0" />
      <span className="max-[389px]:hidden">{site.name}</span>
    </Link>
  );
}
