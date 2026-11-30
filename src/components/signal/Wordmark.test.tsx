import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Wordmark from "./Wordmark";
import { updateFromScroll } from "./store";

vi.mock("./store", () => ({ updateFromScroll: vi.fn() }));

describe("wordmark navigation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    Object.defineProperty(window, "scrollTo", { configurable: true, value: vi.fn() });
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({ matches: false }),
    });
  });

  it("scrolls home to the top and resets the story without navigating", () => {
    const onNavigate = vi.fn();
    render(<MemoryRouter initialEntries={["/"]}><Wordmark onNavigate={onNavigate} /></MemoryRouter>);

    const notPrevented = fireEvent.click(screen.getByRole("link", { name: "Eunchan Hwang" }));

    expect(notPrevented).toBe(false);
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    expect(updateFromScroll).toHaveBeenCalledOnce();
    expect(onNavigate).toHaveBeenCalledOnce();
  });

  it("uses instant scrolling when reduced motion is requested", () => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: true });
    render(<MemoryRouter initialEntries={["/"]}><Wordmark /></MemoryRouter>);

    fireEvent.click(screen.getByRole("link", { name: "Eunchan Hwang" }));

    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" });
  });

  it("keeps normal navigation from another route and closes the mobile menu", () => {
    const onNavigate = vi.fn();
    render(<MemoryRouter initialEntries={["/research"]}><Wordmark onNavigate={onNavigate} /></MemoryRouter>);

    fireEvent.click(screen.getByRole("link", { name: "Eunchan Hwang" }));

    expect(window.scrollTo).not.toHaveBeenCalled();
    expect(updateFromScroll).not.toHaveBeenCalled();
    expect(onNavigate).toHaveBeenCalledOnce();
  });
});
