import { pages, site, workSubnav, awardsSubnav, type PageId } from "@/data/content";
import { lazy, Suspense } from "react";
const Research = lazy(() => import("@/components/signal/Sections").then((module) => ({ default: module.Research })));
const Projects = lazy(() => import("@/components/signal/Sections").then((module) => ({ default: module.Projects })));
import { AwardSections, Education, Experience } from "@/components/signal/RecordSections";
const GallerySection = lazy(() => import("@/components/GallerySection"));
import SiteFooter from "@/components/signal/SiteFooter";

export default function ContentPage({ pageId }: { pageId: Exclude<PageId, "story"> }) {
  const index = pages.findIndex((p) => p.id === pageId);
  const page = pages[index];
  const next = pages[(index + 1) % pages.length];
  if (!page || !next) return null;
  const subnav = pageId === "work" ? workSubnav : pageId === "awards" ? awardsSubnav : [];

  return (
    <div className="page-dots min-h-screen bg-background">
      <div className="bg-background px-5 pb-12 pt-28 md:px-10 md:pb-16 md:pt-36"><div className="mx-auto max-w-[1100px]">
        <p className="mb-3 font-mono text-sm uppercase text-kicker">{site.name}</p>
        <h1 className="text-5xl md:text-7xl">{page.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
      </div></div>
      {subnav.length > 0 && <nav aria-label={page.title} className="sticky top-[60px] z-30 border-b border-border bg-background/85 px-5 backdrop-blur-xl md:px-10"><div className="mx-auto flex max-w-[1100px] flex-wrap gap-x-6 gap-y-2 py-4">{subnav.map((link) => <a key={link.href} href={link.href} className="text-sm text-signal hover:underline">{link.label}</a>)}</div></nav>}
      <main className="mx-auto max-w-[1180px] px-5 md:px-10">
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        {pageId === "work" && <><Education /><Experience /></>}
        {pageId === "research" && <Research />}
        {pageId === "projects" && <Projects />}
        {pageId === "awards" && <AwardSections />}
        {pageId === "gallery" && <section className="record-section"><GallerySection /></section>}
        </Suspense>
      </main>
      <SiteFooter next={next} />
    </div>
  );
}
