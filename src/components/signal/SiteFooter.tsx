import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { hero, pages, site, ui, type PageId } from "@/data/content";
import { useLite } from "./lite";
import { openHowItWorks } from "./HowItWorks";

type SiteFooterProps = {
  next?: { id: PageId; path: string; title: string };
};

export default function SiteFooter({ next }: SiteFooterProps) {
  const { pathname } = useLocation();
  const { lite, toggle } = useLite();
  const focus = "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const link = `${focus} w-fit max-w-full break-words text-signal underline-offset-4 hover:underline`;
  const small = `${focus} h-auto justify-start whitespace-normal p-0 text-xs font-normal text-muted-foreground hover:bg-transparent hover:text-signal`;
  const contacts = [
    { label: site.email, href: `mailto:${site.email}` },
    { label: ui.github, href: site.github },
    { label: ui.linkedin, href: site.linkedin },
    { label: ui.googleScholar, href: site.scholar },
    { label: ui.resumePdf, href: site.resume },
  ];

  return (
    <footer className={`border-t border-border px-5 py-10 md:px-10 print:hidden ${pathname === "/" ? "hero-scrim" : "bg-background/85 backdrop-blur-xl"}`}>
      <div className="mx-auto max-w-[1100px]">
        {next && <div className="mb-10 border-b border-border pb-6 font-mono text-base"><Link to={next.path} className={link}>{ui.next} {next.title} →</Link></div>}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,0.75fr)_minmax(0,1fr)] md:gap-12">
          <div className="min-w-0">
            <p className="font-sans text-xl font-semibold text-foreground">{site.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{site.positioning}</p>
            <ul className="mt-5 space-y-2 font-mono text-xs leading-relaxed text-muted-foreground">
              {hero.stats.map((stat) => <li key={stat}>{stat}</li>)}
            </ul>
          </div>
          <nav aria-label={ui.pages} className="min-w-0 font-mono text-sm">
            <h2 className="mb-4 font-mono text-xs font-normal uppercase text-muted-foreground">{ui.pages}</h2>
            <ul className="space-y-3">
              {pages.map((page) => <li key={page.id}><Link to={page.path} aria-current={pathname === page.path ? "page" : undefined} className={`${link} ${pathname === page.path ? "underline" : ""}`}>{page.title}</Link></li>)}
            </ul>
          </nav>
          <div className="min-w-0 font-mono text-sm">
            <h2 className="mb-4 font-mono text-xs font-normal uppercase text-muted-foreground">{ui.contact}</h2>
            <ul className="space-y-3">
              {contacts.map((contact) => <li key={contact.href}><a href={contact.href} target={contact.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className={link}>{contact.label}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-5 border-t border-border pt-6 font-mono md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button type="button" variant="ghost" className={small} onClick={openHowItWorks}>{ui.howItWorksLink}</Button>
            <Link to="/cv" className={small}>{ui.textVersionLink}</Link>
            <Button type="button" variant="ghost" className={small} onClick={toggle} aria-pressed={lite}>{ui.liteMode}: {lite ? ui.modeOn : ui.modeOff}</Button>
          </div>
          <p className="text-xs text-muted-foreground">{ui.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
