import { experienceGroups, slug, type WorkItem } from "./content";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const count = (name: string, year: string) => {
  const month = MONTHS.indexOf(name);
  if (month < 0 || !/^\d{4}$/.test(year)) throw new Error(`Not a month and year: ${name} ${year}`);
  return Number(year) * 12 + month;
};

/** "Aug 2024–Oct 2026", "Jun–Jul 2025" or "Mar 2024–Present" as months since year 0, last month included. */
export function span(dates: string, now = new Date()): [number, number] {
  const [from, to] = dates.split("–").map((part) => part.trim().split(" "));
  const [endMonth, endYear] = to;
  const end = endMonth === "Present" ? now.getFullYear() * 12 + now.getMonth() + now.getDate() / 31 : count(endMonth, endYear) + 1;
  return [count(from[0], from[1] ?? endYear), end];
}

export type Role = { id: string; group: string; item: WorkItem; from: number; to: number; current: boolean };
const now = new Date();
const spans = experienceGroups.flatMap((group) => group.items.map((item) => ({ item, group: group.id, months: span(item.dates, now) })));
const first = Math.min(...spans.map(({ months }) => months[0]));
const last = Math.max(...spans.map(({ months }) => months[1]));

const STRETCH = 1.35; // recent months get more room, because most of the roles are recent
const height = (month: number) => Math.min(1, Math.max(0, (month - first) / (last - first))) ** STRETCH;

/** Every role with its place in time: 0 is the first one's start, 1 is today. Oldest first. */
export const roles: Role[] = spans
  .map(({ item, group, months }) => ({ id: slug(`${item.org.split(",")[0]} ${item.role}`), group, item, from: height(months[0]), to: height(months[1]), current: item.dates.endsWith("Present") }))
  .sort((a, b) => a.from - b.from || b.to - a.to);

/** Each new year since the first role started. */
export const years = Array.from({ length: Math.floor(last / 12) - Math.floor(first / 12) }, (_, i) => Math.floor(first / 12) + 1 + i).map((year) => ({ year, at: height(year * 12) }));

/** The month at a height, such as "Jun 2025". */
export function monthAt(at: number) {
  const month = Math.min(Math.ceil(last) - 1, Math.floor(first + at ** (1 / STRETCH) * (last - first) + 1e-6));
  return `${MONTHS[month % 12]} ${Math.floor(month / 12)}`;
}

const underWay = (role: Role, at: number) => role.from <= at && role.to >= at;
/** The role to show when time is dragged to `at`: the chosen one while it lasts, otherwise the newest under way. */
export function roleAt(at: number, chosen: Role): Role {
  if (underWay(chosen, at)) return chosen;
  return roles.filter((role) => underWay(role, at)).pop() ?? roles.filter((role) => role.from <= at).pop() ?? roles[0];
}
