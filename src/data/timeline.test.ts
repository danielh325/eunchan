import { describe, expect, it } from "vitest";
import { work } from "./content";
import { monthAt, roleAt, roles, span, years } from "./timeline";

const today = new Date(2026, 11, 25);

describe("experience timeline", () => {
  it.each([
    ["Aug 2024–Oct 2026", [2024 * 12 + 7, 2026 * 12 + 10]],
    ["Jun–Jul 2025", [2025 * 12 + 5, 2025 * 12 + 7]],
    ["Mar 2024–Present", [2024 * 12 + 2, 2026 * 12 + 11 + 25 / 31]],
  ])("reads %s", (dates, months) => { expect(span(dates, today)).toEqual(months); });
  it("rejects a date it cannot read instead of drawing it in the wrong place", () => {
    expect(() => span("Spring 2025–Jul 2025", today)).toThrow();
  });
  it("gives every role its own id and a visible length, oldest first", () => {
    expect(new Set(roles.map((role) => role.id)).size).toBe(work.length);
    for (const role of roles) expect(role.to - role.from, role.id).toBeGreaterThan(0.02);
    expect(roles[0].from).toBe(0);
    expect(roles.every((role) => role.current === (role.to === 1))).toBe(true);
  });
  it("names the month at a height, and marks each new year", () => {
    expect(monthAt(0)).toBe("Aug 2023");
    expect(years.map(({ at }) => monthAt(at))).toEqual(years.map(({ year }) => `Jan ${year}`));
  });
  it("keeps the chosen role while it lasts, then moves to one under way", () => {
    const summer = roles.find((role) => role.item.dates === "Jun–Jul 2025")!;
    expect(roleAt((summer.from + summer.to) / 2, summer)).toBe(summer);
    expect(roleAt(1, summer).current).toBe(true);
    expect(roleAt(0, summer).from).toBe(0);
  });
});
