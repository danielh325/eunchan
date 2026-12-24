import type { ReactNode } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { ui } from "@/data/content";
import CommandPalette from "./CommandPalette";
import HowItWorksDialog from "./HowItWorks";
import Wordmark from "./Wordmark";

type Props = { menuOpen: boolean; setMenuOpen: (open: boolean) => void; paletteOpen: boolean; setPaletteOpen: (open: boolean) => void; links: ReactNode; resume: ReactNode };

/** Everything that opens on top of the page, in one chunk fetched once the page is idle. */
export default function Overlays({ menuOpen, setMenuOpen, paletteOpen, setPaletteOpen, links, resume }: Props) {
  return <>
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetContent side="top" className="w-full gap-0 border-border bg-background px-5 pb-7 pt-5" aria-describedby={undefined}>
        <SheetTitle className="sr-only">{ui.navigation}</SheetTitle>
        <Wordmark onNavigate={() => setMenuOpen(false)} />
        <nav aria-label={ui.navigation} className="my-6 flex flex-col items-start gap-3">{links}</nav>
        {resume}
      </SheetContent>
    </Sheet>
    <HowItWorksDialog />
    <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
    <Toaster theme="dark" />
  </>;
}
