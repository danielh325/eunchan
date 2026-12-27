import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { pages, site } from "@/data/content";
import SiteFooter from "./SiteFooter";
import { openHowItWorks } from "./overlayEvents";

const { toggle } = vi.hoisted(() => ({ toggle: vi.fn() }));
vi.mock("./lite", () => ({ useLite: () => ({ lite: true, toggle }) }));
vi.mock("./overlayEvents", () => ({ openHowItWorks: vi.fn() }));

describe("shared footer actions", () => {
  beforeEach(() => vi.clearAllMocks());

  it("links every page and identifies the current route", () => {
    render(<MemoryRouter initialEntries={["/research"]}><SiteFooter next={pages[3]} /></MemoryRouter>);
    const navigation = within(screen.getByRole("navigation", { name: "Pages" }));
    for (const page of pages) {
      const link = navigation.getByRole("link", { name: page.title });
      expect(link).toHaveAttribute("href", page.path);
      if (page.path === "/research") expect(link).toHaveAttribute("aria-current", "page");
      else expect(link).not.toHaveAttribute("aria-current");
    }
    expect(screen.getByRole("link", { name: "Next: Projects" })).toHaveAttribute("href", "/projects");
  });

  it("uses the existing email, social and PDF destinations", () => {
    render(<MemoryRouter><SiteFooter /></MemoryRouter>);
    expect(screen.getByRole("link", { name: site.email })).toHaveAttribute("href", `mailto:${site.email}`);
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", site.github);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", site.linkedin);
    expect(screen.getByRole("link", { name: "Google Scholar" })).toHaveAttribute("href", site.scholar);
    expect(screen.getByRole("link", { name: "Résumé PDF" })).toHaveAttribute("href", site.resume);
    expect(screen.getByText(site.koreanName)).toHaveAttribute("lang", "ko");
  });

  it("keeps the explanation, text version and lite controls working", () => {
    render(<MemoryRouter><SiteFooter /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "how this works" }));
    expect(openHowItWorks).toHaveBeenCalledOnce();
    expect(screen.getByRole("link", { name: "text version" })).toHaveAttribute("href", "/cv");
    const mode = screen.getByRole("button", { name: "lite mode: on" });
    expect(mode).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(mode);
    expect(toggle).toHaveBeenCalledOnce();
  });
});