import { describe, expect, it } from "vitest";
import { buildHandMesh, buildSegment } from "./handMesh";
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
  it("shades the inside of a hinge darker than the open face of a finger", () => {
    const { positions: p, light } = buildSegment(0.5, 0.3, false, 0.02);
    const mean = (keep: (at: number) => boolean) => { const kept = [...light].filter((_, i) => keep(i * 3)); return kept.reduce((sum, v) => sum + v, 0) / kept.length; };
    const inFork = mean((at) => p[at + 1] > 0.42 && Math.abs(p[at]) < 0.08);
    expect(inFork).toBeLessThan(mean((at) => p[at + 1] > 0.2 && p[at + 1] < 0.3) - 40);
  });
});

describe("land mask", () => {
  it("knows land from sea", () => {
    expect(isLand(9, 38.7)).toBe(true); // Addis Ababa
    expect(isLand(0, -30)).toBe(false); // mid-Atlantic
    expect(landPoints(4).length).toBeGreaterThan(500);
  });
});
