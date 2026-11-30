import { Link, useLocation } from "react-router-dom";
import { site, ui, type PageId } from "@/data/content";
import { useLite } from "./lite";
import { openHowItWorks } from "./HowItWorks";

type SiteFooterProps = {
  next?: { id: PageId; path: string; title: string };
};

export default function SiteFooter({ next }: SiteFooterProps) {
  const { pathname } = useLocation();
  const { lite, toggle } = useLite();
  const small = "rounded-sm text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal";

  return (
    <footer className="border-t border-border bg-background/85 px-5 py-10 backdrop-blur-xl md:px-10 print:hidden">
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-5 font-mono text-sm">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {next && <Link to={next.path} className="text-signal hover:underline">{ui.next} {next.title} →</Link>}
          {pathname !== "/gallery" && <Link to="/gallery" className="text-signal hover:underline">{ui.gallery}</Link>}
        </div>
        <a href={`mailto:${site.email}`} className="text-muted-foreground hover:text-foreground">{site.email}</a>
      </div>
      <div className="mx-auto mt-6 flex max-w-[1100px] flex-wrap gap-x-5 gap-y-2 font-mono">
        <button type="button" className={small} onClick={openHowItWorks}>{ui.howItWorksLink}</button>
        <Link to="/cv" className={small}>{ui.textVersionLink}</Link>
        <button type="button" className={small} onClick={toggle} aria-pressed={lite}>{ui.liteMode}: {lite ? "on" : "off"}</button>
      </div>
    </footer>
  );
}
