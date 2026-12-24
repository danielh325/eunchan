import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { pages, projects, site, ui } from "@/data/content";
import ContentPage from "@/pages/ContentPage";
import { sectionImports } from "@/pages/sections";
import Cv from "@/pages/Cv";
import NotFound from "@/pages/NotFound";
import { LiteProvider } from "./lite";
import SiteLayout from "./SiteLayout";

function visit(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <LiteProvider>
        <Routes>
          <Route element={<SiteLayout />}>
            {pages.map(({ path, id }) => id !== "story" && <Route key={id} path={path} element={<ContentPage pageId={id} />} />)}
            <Route path="/cv" element={<Cv />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </LiteProvider>
    </MemoryRouter>,
  );
}

describe("archive routes", () => {
  // Loaded up front so the tests time the page, not the module transform.
  beforeAll(() => Promise.all(Object.values(sectionImports).map((load) => load())), 60_000);
  beforeEach(() => {
    vi.stubGlobal("scrollTo", vi.fn());
    vi.stubGlobal("localStorage", { getItem: () => "1", setItem: vi.fn() });
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it.each(["work", "research", "projects", "gallery", "awards", "cv", "missing"])("keeps /%s readable in Lite with no story canvas", (path) => {
    const { container } = visit("/" + path);
    expect(document.documentElement.dataset.page).toBe(path);
    expect(container.querySelector("[data-stage-slot]")).toBeNull();
    expect(container.querySelector("canvas")).toBeNull();
    expect(within(screen.getByRole("main")).getByRole("heading", { level: 1 })).toBeVisible();
    if (path === "cv") {
      expect(screen.getByRole("heading", { name: site.name })).toBeVisible();
      expect(screen.getByRole("button", { name: ui.print })).toBeVisible();
    }
  });

  it("can change direction during a route animation without keeping stale pages", async () => {
    vi.stubGlobal("localStorage", { getItem: () => "0", setItem: vi.fn() });
    const { container } = visit("/work");
    const nav = within(screen.getByRole("navigation", { name: ui.navigation }));
    fireEvent.click(nav.getByRole("link", { name: "Awards" }));
    fireEvent.click(nav.getByRole("link", { name: "Research" }));
    expect(await screen.findByRole("heading", { name: "Research", level: 1 })).toBeInTheDocument();
    expect(container.querySelectorAll("main")).toHaveLength(1);
    expect(container.querySelectorAll(".ambient")).toHaveLength(1);
    expect(document.title).toBe(`Research · ${site.name}`);
  });

  it("restores a project filter from the URL and resets without replacing the page", async () => {
    const { container } = visit("/projects?area=Hardware");
    const filter = await screen.findByRole("group", { name: ui.projects });
    const rows = () => container.querySelectorAll(".project-list > li");
    expect(rows()).toHaveLength(projects.filter((p) => p.area === "Hardware").length);
    const main = screen.getByRole("main");
    fireEvent.click(within(filter).getByRole("button", { name: /^All / }));
    expect(await screen.findByRole("heading", { name: projects[0].title })).toBeVisible();
    expect(screen.getByRole("main")).toBe(main);
    expect(rows()).toHaveLength(projects.length);
  });

  it("opens the project named in the URL and moves through the list with arrow keys", async () => {
    visit("/projects?project=3d-cure");
    expect(await screen.findByRole("heading", { name: "3D CURE" })).toBeVisible();
    fireEvent.keyDown(screen.getByRole("button", { name: /^3D CURE/ }), { key: "ArrowDown" });
    expect(await screen.findByRole("heading", { name: projects[2].title })).toBeVisible();
  });

  it("highlights only the roles at the chosen place", async () => {
    const { container } = visit("/work");
    fireEvent.click(await screen.findByRole("button", { name: /^Seoul/ }));
    expect(container.querySelectorAll(".row")).toHaveLength(16);
    expect(container.querySelectorAll(".row:not([data-dim])")).toHaveLength(1);
  });
});
