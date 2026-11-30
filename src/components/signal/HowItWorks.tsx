import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const EVENT = "open-how-it-works";
export const openHowItWorks = () => window.dispatchEvent(new Event(EVENT));

export default function HowItWorksDialog() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg border-border bg-card">
        <DialogHeader>
          <DialogTitle className="font-sans text-2xl">How this works</DialogTitle>
          <DialogDescription className="sr-only">Explanation of the particle animation</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
            <p>
            There is one particle cloud: a single <code className="font-mono text-foreground">THREE.Points</code> with 12,000 points (5,000 on phones).
            Each chapter has a precomputed target point cloud — globe, hand, X-ray, helix, abdominal CT, mouse micro-CT, name — built once on load.
          </p>
          <p>
            Scroll position maps linearly to a timestep t from 1000 to 0. Between chapters k and k+1, the vertex shader receives both
            targets as attributes and interpolates <code className="font-mono text-foreground">mix(from, to, ease(f))</code>, then adds
            per-particle Gaussian noise scaled by σ(f) = 0.75·sin(πf)^0.7 — so every transition visibly re-noises and then denoises.
          </p>
          <p>No per-frame JavaScript loops over particles: the CPU only updates a few uniforms. It's DDIM-flavoured, not a trained model.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
