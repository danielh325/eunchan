import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { pages, site, ui } from "@/data/content";
import Hud from "./Hud";
import CommandPalette from "./CommandPalette";

export default function SiteLayout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = `${pages.find((p) => p.path === pathname)?.title ?? (pathname === "/cv" ? ui.cv : ui.notFound)} · ${site.name}`;
    setMenuOpen(false);
  }, [pathname]);
  const links = (mobile = false) => pages.map((p) => (
    <NavLink key={p.id} to={p.path} end={p.path === "/"} onClick={() => setMenuOpen(false)}
      className={`primary-navigation border-b-2 border-transparent text-muted-foreground transition-colors hover:text-foreground ${mobile ? "py-4 font-serif text-2xl" : "py-5 text-sm"}`}>
      {p.title}
    </NavLink>
  ));
  return (
    <>
      <header className="top-navigation fixed inset-x-0 top-0 z-50 border-b border-border/70 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-4 px-5 md:px-8">
          <Link to="/" className="whitespace-nowrap font-serif text-lg font-bold">{site.name}</Link>
          <nav aria-label={ui.navigation} className="hidden items-center gap-6 min-[769px]:flex">{links()}</nav>
          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="hidden font-mono text-sm min-[769px]:inline-flex"><a href={site.resume} target="_blank" rel="noopener noreferrer">{ui.resume}</a></Button>
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild><Button variant="ghost" size="icon" aria-label={ui.menu} className="min-[769px]:hidden"><Menu /></Button></SheetTrigger>
              <SheetContent side="top" className="w-full pt-8" aria-describedby={undefined}>
                <SheetTitle className="font-serif">{site.name}</SheetTitle>
                <nav aria-label={ui.navigation} className="my-5 flex flex-col">{links(true)}</nav>
                <Button asChild><a href={site.resume} target="_blank" rel="noopener noreferrer">{ui.resumePdf}</a></Button>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      {pathname === "/" && <Hud onOpenPalette={() => setPaletteOpen(true)} />}
      <Outlet />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
    </>
  );
}