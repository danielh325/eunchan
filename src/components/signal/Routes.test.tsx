import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { awards, pages, projects, site, ui, work } from "@/data/content";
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
    Element.prototype.scrollIntoView = vi.fn(); // jsdom has no layout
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
    const cards = () => container.querySelectorAll(".project-grid > li");
    expect(cards()).toHaveLength(projects.filter((p) => p.area === "Hardware").length);
    const main = screen.getByRole("main");
    fireEvent.click(within(filter).getByRole("button", { name: /^All / }));
    await waitFor(() => expect(cards()).toHaveLength(projects.length));
    expect(screen.getByRole("main")).toBe(main);
  });

  it("shows only a name and one line on a card, and everything in its details", async () => {
    visit("/projects");
    const card = await screen.findByRole("button", { name: new RegExp(`^${projects[0].title}`) });
    expect(card).toHaveTextContent(projects[0].line);
    expect(screen.queryByText(projects[0].approach ?? "")).toBeNull();
    fireEvent.click(card);
    const details = within(await screen.findByRole("dialog", { name: projects[0].title }));
    for (const text of [projects[0].problem, projects[0].approach, projects[0].result]) expect(details.getByText(text ?? "")).toBeVisible();
    expect(details.getByRole("link", { name: projects[0].links[0].label })).toHaveAttribute("href", projects[0].links[0].href);
    fireEvent.click(details.getByRole("button", { name: ui.close }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("opens the project named in the URL, even outside the chosen area, and steps with arrow keys", async () => {
    visit("/projects?area=Software&project=3d-cure");
    fireEvent.keyDown(await screen.findByRole("dialog", { name: "3D CURE" }), { key: "ArrowRight" });
    expect(await screen.findByRole("dialog", { name: projects[2].title })).toBeVisible();
  });

  it("shows every award's result at once, and turns a tile over for its story", async () => {
    const { container } = visit("/awards");
    const turn = await screen.findByRole("button", { name: `${ui.details}: International Engineering Olympiad Gold Distinction` });
    for (const award of awards) expect(screen.getByRole("heading", { name: award.title })).toBeInTheDocument();
    expect(container.querySelectorAll(".lead-award, .award-tile")).toHaveLength(awards.length);
    fireEvent.click(turn);
    expect(turn).toHaveAttribute("aria-pressed", "true");
    expect(turn.closest(".award-tile")).toHaveAttribute("data-turned");
  });

  it("tells the story of the role picked from the index, and opens the one named in the URL", async () => {
    const { container } = visit("/work?role=mi2rl-ai-engineering-research-intern");
    const story = () => container.querySelector(".career-story");
    await waitFor(() => expect(story()).toHaveTextContent("Asan Medical Center"));
    expect(container.querySelectorAll(".career-index button")).toHaveLength(work.length);
    fireEvent.click(screen.getByRole("button", { name: "Developers Ethiopia" }));
    expect(story()).toHaveTextContent("President & Lead Developer");
  });

  it("follows the time slider to a role that was under way then", async () => {
    const { container } = visit("/work");
    fireEvent.change(await screen.findByRole("slider", { name: ui.timeline }), { target: { value: "0" } });
    expect(container.querySelector(".career-story")).toHaveTextContent("Aug 2023");
    expect(screen.getByText("Aug 2023", { selector: ".career-month" })).toBeInTheDocument();
  });

  it("lists who I worked with at the chosen place", async () => {
    const { container } = visit("/work");
    fireEvent.click(await screen.findByRole("button", { name: /^Seoul/ }));
    expect(container.querySelectorAll(".places-list > li")).toHaveLength(1);
    fireEvent.click(within(container.querySelector<HTMLElement>(".places-list")!).getByRole("button", { name: /Asan/ }));
    expect(container.querySelector(".career-story")).toHaveTextContent("MI2RL");
  });
});
