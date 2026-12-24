import { describe, expect, it } from "vitest";
import { buildHandMesh } from "./handMesh";
import { isLand, landPoints } from "./landmask";

describe("printed hand mesh", () => {
  const mesh = buildHandMesh(0.05);
  it("is a closed surface: every edge is shared by an even number of triangles", () => {
    const edges = new Map<string, number>();
    for (let i = 0; i < mesh.indices.length; i += 3) {
      const t = mesh.indices.slice(i, i + 3);
      for (const [a, b] of [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]]) {
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        edges.set(key, (edges.get(key) ?? 0) + 1);
      }
    }
    expect(mesh.indices.length).toBeGreaterThan(3000);
    expect([...edges.values()].every((count) => count % 2 === 0)).toBe(true);
  });
  it("only references vertices that exist", () => {
    expect(mesh.indices.every((index) => index < mesh.positions.length / 3)).toBe(true);
    expect(mesh.positions.every(Number.isFinite)).toBe(true);
  });
});

describe("land mask", () => {
  it("knows land from sea", () => {
    expect(isLand(9, 38.7)).toBe(true); // Addis Ababa
    expect(isLand(0, -30)).toBe(false); // mid-Atlantic
    expect(landPoints(4).length).toBeGreaterThan(500);
  });
});
