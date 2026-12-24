import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { chapters, pages, site, ui } from "@/data/content";
import { scrollToChapter } from "./store";
import { useLite } from "./lite";
import { openHowItWorks } from "./overlayEvents";
import { useCopyEmail } from "./useCopyEmail";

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
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder={ui.commandPlaceholder} />
      <CommandList>
        <CommandEmpty>{ui.noResults}</CommandEmpty>
        <CommandGroup heading={ui.pages}>
          {pages.map((p) => <CommandItem key={p.id} onSelect={run(() => navigate(p.path))}>{p.title}</CommandItem>)}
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
