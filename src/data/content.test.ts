import { describe, expect, it } from "vitest";
import { chapters, publications, honors, pages } from "./content";

describe("résumé-backed chapter metrics", () => {
  it("reports five places in the origins chapter", () => {
    expect(chapters.find((c) => c.id === "origins")?.metrics.find((m) => m.label === "places")?.value).toBe("5");
  });
  it("has five distinct primary page destinations", () => {
    expect(pages.map((p) => p.path)).toEqual(["/", "/work", "/research", "/projects", "/awards"]);
  });
  it("keeps awards unique including the four existing 3D CURE awards", () => {
    expect(new Set(honors).size).toBe(honors.length);
    for (const award of ["Diana", "Conrad", "UNESCO BeChangeMaker", "MIT LaunchX"]) {
      expect(honors.filter((h) => h.includes(award))).toHaveLength(1);
    }
  });
  it("keeps all eight chapter timesteps in the requested order", () => {
    expect(chapters.map((c) => c.id)).toEqual(["noise", "origins", "hands", "lungs", "genome", "uncertainty", "mouse", "signal"]);
    expect(chapters.map((c) => c.t)).toEqual([1000, 860, 715, 570, 430, 285, 140, 0]);
  });
  it("reports external TB F1 as 0.77–0.83", () => {
    expect(chapters.find((c) => c.id === "lungs")?.metrics.find((m) => m.label === "external F1")?.value).toBe("0.77–0.83");
    const paper = publications.find((p) => p.key === "hwang2026tb");
    const values = paper?.chip?.match(/\d+\.\d+(?:–\d+\.\d+)?/g);
    expect(values).toEqual(["0.99", "0.77–0.83"]);
  });
});