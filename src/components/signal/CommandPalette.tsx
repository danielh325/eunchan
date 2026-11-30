import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { chapters, navSections, site } from "@/data/content";
import { scrollToChapter, scrollToId } from "./store";
import { useLite } from "./lite";
import { useCopyEmail } from "./useCopyEmail";

export default function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const { lite, toggle } = useLite();
  const { copy } = useCopyEmail();
  const navigate = useNavigate();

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
      <CommandInput placeholder="Jump to a section or run an action…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Sections">
          {[...navSections, { id: "skills", label: "Skills" }, { id: "honors", label: "Honors" }].map((s) => (
            <CommandItem key={s.id} onSelect={run(() => scrollToId(s.id))}>{s.label}</CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Story">
          {chapters.map((c, k) => (
            <CommandItem key={c.id} value={`chapter ${c.name}`} onSelect={run(() => scrollToChapter(k))}>
              <span className="font-mono text-xs text-muted-foreground">t={c.t}</span>&nbsp;{c.name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Actions">
          <CommandItem onSelect={run(() => window.open(site.resume, "_blank", "noopener"))}>Open résumé (PDF)</CommandItem>
          <CommandItem onSelect={run(() => window.open(site.scholar, "_blank", "noopener"))}>Open Google Scholar</CommandItem>
          <CommandItem onSelect={run(copy)}>Copy email</CommandItem>
          <CommandItem onSelect={run(toggle)}>Turn lite mode {lite ? "off" : "on"}</CommandItem>
          <CommandItem onSelect={run(() => navigate("/cv"))}>Text version (/cv)</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
