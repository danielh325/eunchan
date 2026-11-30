import { lazy, Suspense, useEffect, useState } from "react";
import Hud from "@/components/signal/Hud";
import Story from "@/components/signal/Story";
import Sections from "@/components/signal/Sections";
import StaticShape from "@/components/signal/StaticShape";
import CommandPalette from "@/components/signal/CommandPalette";
import { useLite } from "@/components/signal/lite";
import { updateFromScroll } from "@/components/signal/store";

const ParticleField = lazy(() => import("@/components/signal/ParticleField"));

const Index = () => {
  const { lite, webglFailed } = useLite();
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; updateFromScroll(); });
    };
    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      {lite ? (
        <StaticShape />
      ) : (
        <Suspense fallback={<StaticShape chapter={0} />}>
          <ParticleField onFail={webglFailed} />
        </Suspense>
      )}
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[1]" />
      <Hud onOpenPalette={() => setPaletteOpen(true)} />
      <div className="relative z-10">
        <Story />
        <Sections />
      </div>
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
    </div>
  );
};

export default Index;
