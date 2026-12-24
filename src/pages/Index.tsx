import { useEffect } from "react";
import Story from "@/components/signal/Story";
import SiteFooter from "@/components/signal/SiteFooter";
import HomeClosing from "@/components/signal/HomeClosing";
import StaticShape from "@/components/signal/StaticShape";
import { useLite } from "@/components/signal/lite";
import { updateFromScroll } from "@/components/signal/store";

const Index = () => {
  const { lite } = useLite();
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; updateFromScroll(); });
    };
    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <div className="min-h-screen">
      {lite && <StaticShape />}
      <main id="main-content" tabIndex={-1}><Story /><HomeClosing /></main>
      <SiteFooter />
    </div>
  );
};

export default Index;
