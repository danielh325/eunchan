import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { pages, site, ui } from "@/data/content";
import Hud from "./Hud";
import HowItWorksDialog from "./HowItWorks";
import CommandPalette from "./CommandPalette";
import Wordmark from "./Wordmark";
import { updateFromScroll } from "./store";

const navigationPages = pages.filter((page) => page.id !== "story");

export default function SiteLayout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = `${pages.find((p) => p.path === pathname)?.title ?? (pathname === "/cv" ? ui.cv : ui.notFound)} · ${site.name}`;
    setMenuOpen(false);
    const frame = requestAnimationFrame(updateFromScroll);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const links = (mobile = false) => navigationPages.map((page) => (
    <NavLink
      key={page.id}
      to={page.path}
      onClick={() => setMenuOpen(false)}
      className={`primary-navigation w-fit text-sm text-muted-foreground transition-colors hover:text-foreground ${mobile ? "py-2 text-base" : "flex h-[60px] items-center"}`}
    >
      {page.title}
    </NavLink>
  ));

  const resumeLink = <a href={site.resume} target="_blank" rel="noopener noreferrer">{ui.resume}</a>;

  return (
    <>
      <header className="top-navigation fixed inset-x-0 top-0 z-50 h-[60px] border-b border-border backdrop-blur-xl print:hidden">
        <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between gap-4 px-5 md:px-10">
          <Wordmark onNavigate={() => setMenuOpen(false)} />
          <nav aria-label={ui.navigation} className="hidden items-center gap-6 min-[769px]:flex">{links()}</nav>
          <div className="flex items-center">
            <Button asChild variant="outline" size="sm" className="hidden border-cta-border bg-transparent text-sm text-foreground hover:bg-elevated hover:text-foreground min-[769px]:inline-flex">{resumeLink}</Button>
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild><Button variant="ghost" size="icon" aria-label={ui.menu} className="min-[769px]:hidden"><Menu /></Button></SheetTrigger>
              <SheetContent side="top" className="w-full gap-0 border-border bg-background px-5 pb-7 pt-5" aria-describedby={undefined}>
                <SheetTitle className="sr-only">{ui.navigation}</SheetTitle>
                <Wordmark onNavigate={() => setMenuOpen(false)} />
                <nav aria-label={ui.navigation} className="my-6 flex flex-col items-start gap-3">{links(true)}</nav>
                <Button asChild variant="outline" className="w-full border-cta-border bg-transparent text-foreground hover:bg-elevated hover:text-foreground">{resumeLink}</Button>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      {pathname === "/" && <Hud />}
      <Outlet />
      <HowItWorksDialog />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
    </>
  );
}
