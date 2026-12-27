import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { awards, pages, projectModels, projectPath, projects, site, ui, work } from "@/data/content";
import ContentPage from "@/pages/ContentPage";
import { sectionImports } from "@/pages/sections";
import Cv from "@/pages/Cv";
import NotFound from "@/pages/NotFound";
import ProjectPage from "@/pages/ProjectPage";
import { LiteProvider } from "./lite";
import SiteLayout from "./SiteLayout";

function visit(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <LiteProvider>
        <Routes>
          <Route element={<SiteLayout />}>
            {pages.map(({ path, id }) => id !== "story" && <Route key={id} path={path} element={<ContentPage pageId={id} />} />)}
            <Route path="/projects/:id" element={<ProjectPage />} />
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

  // Search engines read the title after the page has started, so it has to match the one in index.html.
  it("names the home page after the person, not the section", () => {
    visit("/");
    expect(document.title).toBe(ui.homeTitle);
    expect(readFileSync("index.html", "utf8")).toContain(`<title>${ui.homeTitle}</title>`);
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
    expect(document.title).toBe(`Research | ${site.name}`);
  });

  it("names every project under the turntable, and turns it with the arrows", async () => {
    vi.stubGlobal("localStorage", { getItem: () => "0", setItem: vi.fn() });
    const { container } = visit("/projects");
    const index = within(await screen.findByRole("navigation", { name: ui.allProjects }));
    expect(index.getAllByRole("link").map((link) => link.getAttribute("href")).sort()).toEqual(projects.map(projectPath).sort());
    const front = () => container.querySelector(".drum-words h2")?.textContent;
    expect(front()).toBe(projects[0].title);
    fireEvent.click(screen.getByRole("button", { name: ui.previousProject }));
    expect(front()).toBe(projects[projects.length - 1].title);
    fireEvent.click(index.getByRole("link", { name: "GeoNDC Monitor" }));
    expect(front()).toBe("GeoNDC Monitor");
    expect(await screen.findByRole("dialog", { name: "GeoNDC Monitor" })).toBeVisible();
  });

  it("offers a working model next to the picture when a project has one", async () => {
    visit("/projects?project=malnutrition-screening");
    const details = within(await screen.findByRole("dialog"));
    fireEvent.change(await details.findByRole("slider"), { target: { value: "11.2" } });
    expect(details.getByText(projectModels["malnutrition-screening"].bands.severe)).toBeVisible();
    fireEvent.click(details.getByRole("button", { name: ui.picture }));
    expect(details.queryByRole("slider")).toBeNull();
    expect(details.getByRole("img", { name: /arm tape/ })).toBeInTheDocument();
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

  it("opens the project named in the URL and steps with arrow keys", async () => {
    visit("/projects?project=3d-cure");
    fireEvent.keyDown(await screen.findByRole("dialog", { name: "3D CURE" }), { key: "ArrowRight" });
    expect(await screen.findByRole("dialog", { name: projects[2].title })).toBeVisible();
  });

  it("gives every project its own page, and steps to the next one", async () => {
    visit(projectPath(projects[0]));
    expect(screen.getByRole("heading", { level: 1, name: projects[0].title })).toBeVisible();
    expect(document.title).toBe(`${projects[0].title} | ${site.name}`);
    expect(document.documentElement.dataset.page).toBe("projects");
    expect(screen.getByText(projects[0].approach ?? "")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: ui.nextProject }));
    expect(await screen.findByRole("heading", { level: 1, name: projects[1].title })).toBeVisible();
  });

  it("answers an unknown project with the not-found page", () => {
    visit("/projects/nothing-here");
    expect(screen.getByRole("heading", { level: 1, name: ui.notFound })).toBeVisible();
    expect(document.documentElement.dataset.page).toBe("missing");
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

  it("opens the role named in the URL, then the one picked from the list", async () => {
    const { container } = visit("/work?role=mi2rl-ai-engineering-research-intern");
    const story = () => container.querySelectorAll("[data-open] .career-story");
    await waitFor(() => expect(story()).toHaveLength(1));
    expect(story()[0]).toHaveTextContent("AI Engineering Research Intern");
    expect(container.querySelectorAll(".career-row")).toHaveLength(work.length);
    fireEvent.click(screen.getByRole("button", { name: /^Developers Ethiopia/ }));
    expect(story()).toHaveLength(1);
    expect(story()[0]).toHaveTextContent("President & Lead Developer");
  });
});
