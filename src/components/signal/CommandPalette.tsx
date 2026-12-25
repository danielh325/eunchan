import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { awards, chapters, pages, programs, projects, publications, site, slug, ui, work, type PageId } from "@/data/content";
import { scrollToChapter } from "./store";
import { useLite } from "./lite";
import { openHowItWorks } from "./overlayEvents";
import { useCopyEmail } from "./useCopyEmail";

/** What each page holds, so a lab, paper or award name finds the page it is on. */
const pageKeywords: Partial<Record<PageId, string[]>> = {
  work: work.flatMap((item) => [item.org, item.role]),
  research: publications.flatMap((paper) => [paper.title, paper.venue]),
  awards: [...awards, ...programs].flatMap((award) => [award.title, award.issuer ?? ""]),
};

/** Every typed word must appear; cmdk's default fuzzy match is too loose over long titles. */
const matchesWords = (value: string, search: string, keywords: string[] = []) => {
  const text = [value, ...keywords].join(" ").toLowerCase();
  return search.toLowerCase().split(/\s+/).every((word) => text.includes(word)) ? 1 : 0;
};

export default function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const { lite, toggle } = useLite();
  const { copy } = useCopyEmail();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const visitChapter = (k: number) => {
    if (pathname === "/") { scrollToChapter(k); return; }
    navigate("/");
    let attempts = 0;
    const waitForStory = () => {
      if (document.getElementById("story")) scrollToChapter(k);
      else if (++attempts < 60) requestAnimationFrame(waitForStory);
    };
    requestAnimationFrame(waitForStory);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(!open); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const run = (fn: () => void) => () => { setOpen(false); setTimeout(fn, 50); };

  return (
    <CommandDialog open={open} onOpenChange={setOpen} filter={matchesWords}>
      <CommandInput placeholder={ui.commandPlaceholder} />
      <CommandList>
        <CommandEmpty>{ui.noResults}</CommandEmpty>
        <CommandGroup heading={ui.pages}>
          {pages.map((p) => <CommandItem key={p.id} keywords={pageKeywords[p.id]} onSelect={run(() => navigate(p.path))}>{p.title}</CommandItem>)}
        </CommandGroup>
        <CommandGroup heading={ui.projects}>
          {projects.map((project) => (
            <CommandItem key={project.title} keywords={[project.tag, project.area, ...project.tags]} onSelect={run(() => navigate(`/projects?project=${slug(project.title)}`))}>{project.title}</CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={ui.story}>
          {chapters.map((c, k) => (
            <CommandItem key={c.id} value={`chapter ${c.name}`} onSelect={run(() => visitChapter(k))}>
              <span className="font-mono text-xs text-muted-foreground">t={c.t}</span>&nbsp;{c.name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={ui.actions}>
          <CommandItem onSelect={run(() => window.open(site.resume, "_blank", "noopener"))}>{ui.openResume}</CommandItem>
          <CommandItem onSelect={run(() => window.open(site.scholar, "_blank", "noopener"))}>{ui.openScholar}</CommandItem>
          <CommandItem onSelect={run(copy)}>{ui.copyEmail}</CommandItem>
          <CommandItem onSelect={run(toggle)}>{lite ? ui.liteOff : ui.liteOn}</CommandItem>
          <CommandItem onSelect={run(() => navigate("/cv"))}>{ui.textVersion}</CommandItem>
          <CommandItem onSelect={run(openHowItWorks)}>{ui.howItWorks}</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
