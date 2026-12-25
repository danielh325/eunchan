import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { ui } from "@/data/content";
import CommandPalette from "./CommandPalette";
import { LiteProvider } from "./lite";

function Harness() {
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  return <><button type="button" onClick={() => setOpen(true)}>opener</button><output>{pathname + search}</output><CommandPalette open={open} setOpen={setOpen} /></>;
}

function openSearch(query: string) {
  render(<MemoryRouter><LiteProvider><Harness /></LiteProvider></MemoryRouter>);
  const opener = screen.getByRole("button", { name: "opener" });
  opener.focus();
  fireEvent.click(opener);
  fireEvent.change(screen.getByRole("combobox"), { target: { value: query } });
  return opener;
}

describe("site search", () => {
  beforeAll(() => { Element.prototype.scrollIntoView = vi.fn(); });
  afterEach(cleanup);

  it("finds a project by name and opens it", async () => {
    openSearch("kairos");
    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(1);
    fireEvent.click(options[0]);
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("/projects?project=kairos"));
  });

  it("finds the page that mentions a lab, and says so when nothing matches", () => {
    openSearch("asan medical");
    expect(screen.getByRole("option", { name: "Work" })).toBeVisible();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zzz" } });
    expect(screen.getByText(ui.noResults)).toBeVisible();
  });

  it("gives focus back to the button that opened it", async () => {
    const opener = openSearch("");
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    await waitFor(() => expect(opener).toHaveFocus());
  });
});
