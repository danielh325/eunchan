import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { TooltipProvider } from "@/components/ui/tooltip";
import { hero } from "@/data/content";
import Hero from "./Hero";

describe("hero actions", () => {
  it("offers exactly two CTAs with the requested destinations", () => {
    const { container } = render(<MemoryRouter><TooltipProvider><Hero /></TooltipProvider></MemoryRouter>);
    const actions = container.querySelector("[data-hero-actions]");
    if (!(actions instanceof HTMLElement)) throw new Error("Missing hero actions");
    expect(within(actions).getAllByRole("link")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "View work" })).toHaveAttribute("href", "/work");
    expect(screen.getByRole("link", { name: "Résumé" })).toHaveAttribute("href", "/Eunchan_Hwang_Resume_CV.pdf");
    expect(hero.actions).toHaveLength(2);
  });
});