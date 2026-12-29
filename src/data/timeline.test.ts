import { describe, expect, it } from "vitest";
import { work } from "./content";
import { roles, span, years } from "./timeline";

const today = new Date(2026, 11, 25);

describe("experience timeline", () => {
  it.each([
    ["Aug 2024–Oct 2026", [2024 * 12 + 7, 2026 * 12 + 10]],
    ["Jun–Jul 2025", [2025 * 12 + 5, 2025 * 12 + 7]],
    ["Mar 2024–Present", [2024 * 12 + 2, 2026 * 12 + 11 + 25 / 31]],
    ["Aug 2026–Dec 2026", [2026 * 12 + 7, 2026 * 12 + 11 + 25 / 31]],
  ])("reads %s", (dates, months) => { expect(span(dates, today)).toEqual(months); });
  it("rejects a date it cannot read instead of drawing it in the wrong place", () => {
    expect(() => span("Spring 2025–Jul 2025", today)).toThrow();
  });
  it("gives every role its own id and a visible length, oldest first", () => {
    expect(new Set(roles.map((role) => role.id)).size).toBe(work.length);
    for (const role of roles) expect(role.to - role.from, role.id).toBeGreaterThan(0.02);
    expect(roles[0].from).toBe(0);
    expect(roles.filter((role) => role.current).every((role) => role.to === 1)).toBe(true);
  });
  it("marks each new year in order, between the first role and today", () => {
    expect(years.map(({ year }) => year)).toEqual(Array.from({ length: new Date().getFullYear() - 2023 }, (_, i) => 2024 + i));
    expect(years.every(({ at }, i) => at > (years[i - 1]?.at ?? 0) && at < 1)).toBe(true);
  });
});
