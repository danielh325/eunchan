import { Link } from "react-router-dom";
import { pages, site, ui, type PageId } from "@/data/content";
import { Work, Research, Projects, Skills, Honors } from "@/components/signal/Sections";
import GallerySection from "@/components/GallerySection";

export default function ContentPage({ pageId }: { pageId: Exclude<PageId, "story"> }) {
  const index = pages.findIndex((p) => p.id === pageId);
  const page = pages[index];
  const next = pages[(index + 1) % pages.length];
  if (!page || !next) return null;
  return (
    <div className="page-dots min-h-screen bg-background">
      <main className="mx-auto max-w-5xl px-5 pb-12 pt-28 md:px-10 md:pt-36">
        <h1 className="font-display text-5xl font-bold md:text-7xl">{page.title}</h1>
        <p className="mb-6 mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
        {pageId === "work" && <><Work /><Skills /></>}
        {pageId === "research" && <Research />}
        {pageId === "projects" && <><Projects /><section className="py-12"><h2 className="mb-8 font-display text-4xl font-bold">{ui.gallery}</h2><GallerySection /></section></>}
        {pageId === "awards" && <Honors />}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-border/60 pt-8 font-mono text-xs">
          <Link to={next.path} className="text-signal hover:underline">{ui.next} {next.title} →</Link>
          <a href={`mailto:${site.email}`} className="text-muted-foreground hover:text-foreground">{site.email}</a>
        </footer>
      </main>
    </div>
  );
}