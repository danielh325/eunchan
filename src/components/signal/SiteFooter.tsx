import { FileText, Github, GraduationCap, Linkedin, Mail } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { pages, site, ui, type PageId } from "@/data/content";
import { useLite } from "./lite";
import { openHowItWorks } from "./overlayEvents";

type SiteFooterProps = {
  next?: { id: PageId; path: string; title: string };
};

export default function SiteFooter({ next }: SiteFooterProps) {
  const { pathname } = useLocation();
  const { lite, toggle } = useLite();
  const focus = "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const link = `${focus} w-fit max-w-full break-words text-signal underline-offset-4 hover:underline`;
  const small = `${focus} text-left text-xs text-muted-foreground hover:text-signal`;
  const contacts = [
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: Github, label: ui.github, href: site.github },
    { icon: Linkedin, label: ui.linkedin, href: site.linkedin },
    { icon: GraduationCap, label: ui.googleScholar, href: site.scholar },
    { icon: FileText, label: ui.resumePdf, href: site.resume },
  ];

  return (
    <footer className="relative z-10 border-t border-border bg-background px-5 py-10 md:px-10 print:hidden">
      <div className="mx-auto max-w-[1320px]">
        {next && <div className="mb-10 border-b border-border pb-6 font-mono text-base"><Link to={next.path} className={link}>{ui.next} {next.title}</Link></div>}
        <div className="grid grid-cols-1 gap-x-[--gutter] gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          <div className="min-w-0 lg:col-span-2">
            <p className="text-xl font-extrabold tracking-[-0.03em] text-heading">{site.name}</p>
            <p className="mt-3 max-w-sm text-balance text-sm leading-relaxed text-muted-foreground">{site.positioning}</p>
          </div>
          <nav aria-label={ui.pages} className="footer-pages min-w-0 text-[15px]">
            <h2 className="mb-3 text-sm font-semibold tracking-normal text-muted-foreground max-md:sr-only">{ui.pages}</h2>
            <ul className="lg:space-y-2">
              {pages.map((page) => <li key={page.id}><Link to={page.path} aria-current={pathname === page.path ? "page" : undefined} className={`${link} ${pathname === page.path ? "underline" : ""}`}>{page.title}</Link></li>)}
            </ul>
          </nav>
          <div className="footer-contact min-w-0 text-[15px]">
            <h2 className="mb-3 text-sm font-semibold tracking-normal text-muted-foreground max-md:sr-only">{ui.contact}</h2>
            <ul className="lg:space-y-2">
              {contacts.map((contact) => <li key={contact.href}><a href={contact.href} target={contact.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className={link}><contact.icon aria-hidden size={20} className="md:hidden" /><span>{contact.label}</span></a></li>)}
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-1 border-t border-border pt-3 md:mt-10 md:pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <button type="button" className={small} onClick={openHowItWorks}>{ui.howItWorksLink}</button>
            <Link to="/cv" className={small}>{ui.textVersionLink}</Link>
            <button type="button" className={small} onClick={toggle} aria-pressed={lite}>{ui.liteMode}: {lite ? ui.modeOn : ui.modeOff}</button>
          </div>
          <p className="text-xs text-muted-foreground">{ui.copyright}, <span lang="ko">{site.koreanName}</span></p>
        </div>
      </div>
    </footer>
  );
}
