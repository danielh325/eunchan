import { describe, expect, it } from "vitest";
import { pages, projectPath, projects, publications, site } from "./content";
import { structuredData } from "./structuredData";

const graph = (path: string) => structuredData(path)["@graph"] as Record<string, unknown>[];
const ofType = (path: string, type: string) => graph(path).filter((node) => node["@type"] === type);

describe("facts for search engines", () => {
  it("names the same person on every page", () => {
    for (const path of [...pages.map((page) => page.path), "/cv", ...projects.map(projectPath)]) {
      const [person, ...others] = ofType(path, "Person");
      expect(others).toHaveLength(0);
      expect(person).toMatchObject({ name: site.name, alternateName: expect.arrayContaining([site.fullName, site.koreanName]), sameAs: expect.arrayContaining([site.github, site.linkedin, site.scholar]) });
      expect(JSON.stringify(graph(path))).not.toContain("undefined");
    }
  });

  it("credits every project and published paper", () => {
    for (const project of projects) expect(ofType(projectPath(project), "CreativeWork")[0]).toMatchObject({ name: project.title, url: site.url + projectPath(project) });
    expect(ofType("/research", "ScholarlyArticle")).toHaveLength(publications.filter((paper) => paper.status === "published").length);
    expect(new Set(projects.map(projectPath)).size).toBe(projects.length);
  });
});
