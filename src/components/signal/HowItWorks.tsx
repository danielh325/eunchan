import { ui } from "@/data/content";
import { HOW_IT_WORKS } from "./overlayEvents";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function HowItWorksDialog() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(HOW_IT_WORKS, onOpen);
    return () => window.removeEventListener(HOW_IT_WORKS, onOpen);
  }, []);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90svh] max-w-lg overflow-y-auto border-border bg-card">
        <DialogHeader>
          <DialogTitle className="font-sans text-2xl">{ui.howItWorks}</DialogTitle>
          <DialogDescription className="sr-only">{ui.particleDescription}</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
          {ui.particleExplanation.map((text) => <p key={text}>{text}</p>)}
          <div className="border-t border-border pt-3 text-sm">
            <p>{ui.scanCreditsLabel}</p>
            <ul>{ui.scanCredits.map(({ text, href, license, licenseHref }) => (
              <li key={href}><a className="underline underline-offset-2 hover:text-foreground" href={href} target="_blank" rel="noopener noreferrer">{text}</a>, <a className="underline underline-offset-2 hover:text-foreground" href={licenseHref} target="_blank" rel="noopener noreferrer">{license}</a></li>
            ))}</ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
