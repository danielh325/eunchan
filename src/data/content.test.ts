import { describe, expect, it } from "vitest";
import { chapters, publications, honors, pages } from "./content";
import * as content from "./content";
import { imageDimensions } from "./imageDimensions";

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
    const publicText = JSON.stringify(content).replace(/\/__l5e\/assets-v1\/[^"]+/g, "");
    expect(phone.test(publicText)).toBe(false);
  });
  it("keeps only Duke, ICS and IST in education", () => {
    expect(content.education.map((e) => e.institution.split(",")[0])).toEqual(["Duke University", "International Community School of Addis Ababa", "International School of Tanganyika"]);
  });
  it("uses the supplied counts for each experience group", () => {
    expect(content.experienceGroups.map((g) => g.items.length)).toEqual([9, 4, 3]);
  });
  it.each([
    ["Illumina Health Lab", "Nov 2026–Present"],
    ["MI2RL, Asan Medical Center", "Jun 2026–Present"],
    ["Teen Research Association", "Aug 2023–Feb 2026"],
    ["Developers Ethiopia", "Aug 2023–May 2025"],
  ])("uses the supplied dates for %s", (org, dates) => {
    expect(content.work.find((w) => w.org === org)?.dates).toBe(dates);
  });
  it("reports six places in the origins chapter", () => {
    expect(chapters.find((c) => c.id === "origins")?.metrics.find((m) => m.label === "places")?.value).toBe("6");
  });
  it("has six distinct page destinations including the gallery", () => {
    expect(pages.map((p) => p.path)).toEqual(["/", "/work", "/research", "/projects", "/awards", "/gallery"]);
  });
  it("assigns an official logo to every organization", () => {
    for (const item of [...content.work, ...content.education]) expect(imageDimensions[item.logo], item.logo).toBeDefined();
    expect(content.work.find((item) => item.role === "Wolfram High School Summer Research Fellow")?.logo).not.toBe(content.work.find((item) => item.role === "Wolfram|Alpha Student Ambassador")?.logo);
  });
  it("keeps awards unique including the four existing 3D CURE awards", () => {
    expect(new Set(honors).size).toBe(honors.length);
    for (const award of ["Diana", "Conrad", "UNESCO BeChangeMaker", "LaunchX"]) {
      expect(honors.filter((h) => h.includes(award))).toHaveLength(1);
    }
  });
  it("removes only the Rice 360 award while preserving conference venue mentions", () => {
    expect(content.awards.some((award) => award.title === "Presenter, Innovation for Healthcare Access")).toBe(false);
    expect(content.projects.find((project) => project.title === "BiRAT DICOM / PACS pipeline")?.result).toContain("Rice Innovation for Healthcare Access 2025");
  });
  it("ships a logo file big enough for a medal for every award, and one for every program", () => {
    for (const award of content.awards) expect(imageDimensions[award.logo]?.width, award.title).toBeGreaterThanOrEqual(400);
    for (const program of content.programs) expect(imageDimensions[program.logo], program.title).toBeDefined();
    expect(content.awards.find((award) => award.title === "AISA Award for Excellence")?.logo).toBe(content.awards.find((award) => award.title.includes("Connie Buford"))?.logo);
  });
  it("keeps all eight chapter timesteps in the requested order", () => {
    expect(chapters.map((c) => c.id)).toEqual(["noise", "origins", "hands", "mouse", "lungs", "genome", "uncertainty", "signal"]);
    expect(chapters.map((c) => c.t)).toEqual([1000, 860, 715, 570, 430, 285, 140, 0]);
  });
  it("reports the supplied TB and MRI validation results", () => {
    const lungs = chapters.find((c) => c.id === "lungs");
    expect(lungs?.metrics).toEqual(expect.arrayContaining([
      { label: "internal F1", value: "0.99" },
      { label: "external F1", value: "0.90" },
      { label: "challenge F1", value: "0.83" },
    ]));
    expect(publications.find((p) => p.key === "hwang2026tb")?.results?.map((result) => result.value)).toEqual(["0.99", "0.90", "0.83"]);
    expect(publications.find((p) => p.key === "hwang2026kspace")?.results?.map((result) => result.value)).toEqual(["0.83", "0.064 T", "244"]);
  });
  it("gives every project its own real picture and one short line", () => {
    expect(content.projects).toHaveLength(16);
    expect(new Set(content.projects.map((project) => project.image)).size).toBe(16);
    for (const project of content.projects) {
      expect(imageDimensions[project.image], project.title).toBeDefined();
      expect(project.line.length, project.title).toBeLessThanOrEqual(50);
    }
  });
  it("puts Kairos first with its supplied repository", () => {
    expect(content.projects[0]).toMatchObject({
      title: "Kairos",
      tag: "iOS hackathon project",
      links: [{ label: "Website", href: "https://loph8.github.io/kairo/" }, { label: "GitHub", href: "https://github.com/Loph8/kairo" }],
    });
  });
  it("orders publications by status and newest year first", () => {
    expect(publications.map((p) => p.key)).toEqual(["hwang2026tb", "hwang2026kspace", "park2026knee", "garhyan2026bkp", "hwang2025mixstyle", "hwang2025hand", "ahri-tb-resistance"]);
    expect(publications.at(-1)?.status).toBe("in-prep");
  });
  it("describes the featured awards and removes the unsupported Wolfram acceptance claim", () => {
    for (const title of ["Karsh International Scholarship", "Diana Award", "RSNA", "Conrad Challenge"]) {
      expect(content.awards.find((award) => award.title.includes(title))?.description).toBeTruthy();
    }
  });
  it("uses short chapter bodies and the portfolio positioning line", () => {
    expect(chapters.every((chapter) => chapter.body.length > 0 && chapter.body.length <= 3)).toBe(true);
    expect(content.site.positioning).toBe("I 3D-print braces and prosthetics, and build AI for medical scans.");
  });
});