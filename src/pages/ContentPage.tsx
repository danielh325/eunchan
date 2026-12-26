import { lazy, Suspense } from "react";
import { pages, workSubnav, awardsSubnav, ui, type PageId } from "@/data/content";
import SiteFooter from "@/components/signal/SiteFooter";
import PageHandoff from "@/components/signal/PageHandoff";
import { sectionImports } from "./sections";

const sections = {
  work: lazy(sectionImports.work), research: lazy(sectionImports.research), projects: lazy(sectionImports.projects),
  awards: lazy(sectionImports.awards), gallery: lazy(sectionImports.gallery),
};

export default function ContentPage({ pageId }: { pageId: Exclude<PageId, "story"> }) {
  const index = pages.findIndex((page) => page.id === pageId);
  const page = pages[index];
  const next = pages[(index + 1) % pages.length];
  const subnav = pageId === "work" ? workSubnav : pageId === "awards" ? awardsSubnav : [];
  const Section = sections[pageId];

  return (
    <div className="min-h-screen">
      <main id="main-content" key={pageId} tabIndex={-1} className="wrap pb-20 md:pb-24">
        <header className="page-head">
          <h1 className="page-title" data-stem={/^[PR]/.test(page.title) || undefined}>{page.title}</h1>
          <div>
            <p className="max-w-[58ch] text-pretty text-[17px] leading-relaxed text-supporting">{page.intro}</p>
            {subnav.length > 0 && <nav aria-label={ui.onThisPage} className="mt-3 flex flex-wrap gap-x-5 gap-y-1">{subnav.map((link) => <a key={link.href} href={link.href} className="text-link">{link.label}</a>)}</nav>}
          </div>
        </header>
        <Suspense fallback={<div className="min-h-[60svh] text-signal" role="status">{ui.loading}</div>}><Section /></Suspense>
      </main>
      <PageHandoff next={next} />
      <SiteFooter />
    </div>
  );
}
