import { Link } from "react-router-dom";
import { pages, site, ui, workSubnav, awardsSubnav, type PageId } from "@/data/content";
import { Research, Projects } from "@/components/signal/Sections";
import { AwardSections, Education, Experience, RecordHeading } from "@/components/signal/RecordSections";
import GallerySection from "@/components/GallerySection";

export default function ContentPage({ pageId }: { pageId: Exclude<PageId, "story"> }) {
  const index = pages.findIndex((p) => p.id === pageId);
  const page = pages[index];
  const next = pages[(index + 1) % pages.length];
  if (!page || !next) return null;
  const subnav = pageId === "work" ? workSubnav : pageId === "awards" ? awardsSubnav : [];
  return (
    <div className="page-dots min-h-screen bg-background">
      <div className="bg-band px-5 pb-12 pt-28 md:px-10 md:pb-16 md:pt-36"><div className="mx-auto max-w-[1100px]">
        <p className="mb-3 font-mono text-sm uppercase text-kicker">{site.name}</p>
        <h1 className="font-serif text-5xl md:text-7xl">{page.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
      </div></div>
      {subnav.length > 0 && <nav aria-label={page.title} className="sticky top-16 z-30 border-b border-border bg-card px-5 md:px-10"><div className="mx-auto flex max-w-[1100px] flex-wrap gap-x-6 gap-y-2 py-4">{subnav.map((link) => <a key={link.href} href={link.href} className="text-sm text-signal hover:underline">{link.label}</a>)}</div></nav>}
      <main className="mx-auto max-w-[1180px] px-5 md:px-10">
        {pageId === "work" && <><Education /><Experience /></>}
        {pageId === "research" && <Research />}
        {pageId === "projects" && <><Projects /><section className="record-section"><RecordHeading kicker={page.title} title={ui.gallery} /><GallerySection /></section></>}
        {pageId === "awards" && <AwardSections />}
      </main>
      <footer className="bg-band px-5 py-10 md:px-10"><div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-5 font-mono text-sm">
        <Link to={next.path} className="text-signal hover:underline">{ui.next} {next.title} →</Link>
        <a href={`mailto:${site.email}`} className="text-muted-foreground hover:text-foreground">{site.email}</a>
      </div></footer>
    </div>
  );
}
