import { lazy, startTransition, Suspense, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, Search } from "lucide-react";
import { pages, projectPath, projects, site, ui } from "@/data/content";
import { whenIdle } from "@/lib/idle";
import { preloadPages } from "@/pages/sections";
import { useLite } from "./lite";
import Hud from "./Hud";
import { useFlow } from "./useFlow";
import Wordmark from "./Wordmark";

// A failed download leaves that piece out instead of blanking the page.
const nothing = () => ({ default: () => null });
const Stage = lazy(() => import("@/components/stage/Stage").catch(nothing));
const Overlays = lazy(() => import("./Overlays").catch(() => ({ default: (() => null) as unknown as typeof import("./Overlays").default })));
const PRELOAD_AFTER_MS = 4000;
const navigationPages = pages.filter((page) => page.id !== "story");

function PageNavLink({ to, mobile, onNavigate, children }: { to: string; mobile: boolean; onNavigate: () => void; children: ReactNode }) {
  const flow = useFlow();
  return (
    <NavLink
      to={to}
      onClick={(event) => { onNavigate(); flow(event, to); }}
      className={`primary-navigation ${mobile ? "py-2 text-2xl" : ""}`}
    >
      {children}
    </NavLink>
  );
}

export default function SiteLayout() {
  const { pathname: path, hash } = useLocation();
  const pathname = path.replace(/\/+$/, "") || "/";
  const page = pages.find((p) => p.path === pathname);
  const project = projects.find((item) => projectPath(item) === pathname);
  const pageId = page?.id ?? (project ? "projects" : pathname === "/cv" ? "cv" : "missing");
  const { lite, motionEnabled } = useLite();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [settled, setSettled] = useState(false);
  // The canvas is not in the pre-rendered HTML, so it joins after the first render.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // Transitions, because an urgent update would discard pre-rendered content whose code is still loading.
    startTransition(() => setMounted(true));
    const cancel = whenIdle(() => startTransition(() => setSettled(true)));
    // Other pages wait until this one has had the connection to itself.
    const preload = window.setTimeout(preloadPages, PRELOAD_AFTER_MS);
    return () => { cancel(); window.clearTimeout(preload); };
  }, []);

  useLayoutEffect(() => {
    document.documentElement.dataset.page = pageId;
    document.title = pathname === "/" ? ui.homeTitle : `${page?.title ?? project?.title ?? (pageId === "cv" ? ui.cv : ui.notFound)} | ${site.name}`;
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
    setMenuOpen(false);
  }, [pathname, pageId, page, project, hash]);

  const links = (mobile = false) => navigationPages.map((page) => (
    <PageNavLink key={page.id} to={page.path} mobile={mobile} onNavigate={() => setMenuOpen(false)}>{page.title}</PageNavLink>
  ));

  const resumeLink = <a href={site.resume} target="_blank" rel="noopener noreferrer">{ui.resume}</a>;

  return (
    <>
      <div aria-hidden className="ambient print:hidden" />
      {mounted && !lite && <Suspense fallback={null}><Stage page={pageId} /></Suspense>}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded focus:bg-background focus:px-4 focus:py-2">{ui.skipContent}</a>
      <header className="top-navigation print:hidden">
        <div className="wrap flex h-full items-center justify-between gap-4">
          <Wordmark onNavigate={() => setMenuOpen(false)} />
          <nav aria-label={ui.navigation} className="hidden items-center gap-1 min-[900px]:flex">{links()}</nav>
          <div className="flex items-center gap-1">
            <button type="button" className="icon-link" aria-label={ui.search} title={`${ui.search} (⌘K)`} onClick={() => setPaletteOpen(true)}><Search aria-hidden size={18} /></button>
            <span className="primary-navigation hidden min-[900px]:block">{resumeLink}</span>
            <button type="button" className="icon-link min-[900px]:hidden" aria-label={ui.menu} aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Menu aria-hidden size={20} /></button>
          </div>
        </div>
      </header>
      {pathname === "/" && <Hud />}
      <Suspense fallback={<div role="status" className="grid min-h-screen place-items-center text-signal">{ui.loading}</div>}>
        <RouteSurface key={pathname} page={pageId} animate={motionEnabled} hash={hash} />
      </Suspense>
      {(settled || menuOpen || paletteOpen) && <Suspense fallback={null}>
        <Overlays menuOpen={menuOpen} setMenuOpen={setMenuOpen} paletteOpen={paletteOpen} setPaletteOpen={setPaletteOpen} links={links(true)} resume={<span className="action">{resumeLink}</span>} />
      </Suspense>}
    </>
  );
}

// Replace immediately on navigation. Only dissolve the incoming outlet, so
// interrupted routes never retain a second focus tree or an old story canvas.
function RouteSurface({ page, animate, hash }: { page: string; animate: boolean; hash: string }) {
  // A page that arrives by view transition is already fading in.
  const [flowing] = useState(() => typeof document !== "undefined" && "flowing" in document.documentElement.dataset);
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    // The awards page opens up its layers so its medals can stand in front of their blocks of colour.
    <div className={page === "story" ? undefined : `relative ${page === "awards" ? "" : "z-10"} ${animate && !hash && !flowing ? "page-enter" : ""}`}>
      <Outlet />
    </div>
  );
}
