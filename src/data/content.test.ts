import { describe, expect, it } from "vitest";
import { chapters, publications, honors, pages } from "./content";
import * as content from "./content";

describe("résumé-backed chapter metrics", () => {
  it("excludes the removed research organization from all content", () => {
    const forbidden = new RegExp(["Yee" + " Collins", "Y" + "CRG"].join("|"), "i");
    expect(forbidden.test(JSON.stringify(content))).toBe(false);
  });
  it("includes the supplied Tanganyika education record", () => {
    expect(content.education.find((e) => e.institution.includes("Tanganyika"))).toMatchObject({
      institution: "International School of Tanganyika, Dar es Salaam, Tanzania", degree: "IB MYP", dates: "2022–2023",
    });
  });
  it("contains no phone number in public content", () => {
    const phone = /(?<!\d)(?:\+\d{1,3}[\s.-]?)?(?:\(\d{3}\)|\d{3})[\s.-]?\d{3}[\s.-]?\d{4}(?!\d)/;
    expect(phone.test(JSON.stringify(content))).toBe(false);
  });
  it("uses the supplied counts for each experience group", () => {
    expect(content.experienceGroups.map((g) => g.items.length)).toEqual([10, 4, 8]);
  });
  it.each([
    ["Illumina Health Lab", "Nov 2026–Present"],
    ["MI2RL, Asan Medical Center", "Jun 2026–Present"],
    ["Universal Limbs", "Feb 2025–Jan 2026"],
    ["Developers Ethiopia", "Aug 2023–May 2025"],
  ])("uses the supplied dates for %s", (org, dates) => {
    expect(content.work.find((w) => w.org === org)?.dates).toBe(dates);
  });
  it("reports five places in the origins chapter", () => {
    expect(chapters.find((c) => c.id === "origins")?.metrics.find((m) => m.label === "places")?.value).toBe("5");
  });
  it("has six distinct page destinations including the gallery", () => {
    expect(pages.map((p) => p.path)).toEqual(["/", "/work", "/research", "/projects", "/awards", "/gallery"]);
  });
  it("assigns an official logo to every organization except the ThinkNeuro monogram", () => {
    expect(content.work.filter((item) => !item.logo).map((item) => item.org)).toEqual(["ThinkNeuro"]);
    expect(content.education.every((item) => Boolean(item.logo))).toBe(true);
    expect(content.work.find((item) => item.role === "Wolfram High School Summer Research Fellow")?.logo).not.toBe(content.work.find((item) => item.role === "Wolfram|Alpha Student Ambassador")?.logo);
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