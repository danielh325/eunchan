import { projectPath, projects, publications, site, socialLinks, type Project } from "./content";

/** Facts for search engines (schema.org), written into the pages at build time. */
const PERSON = `${site.url}/#person`;
const absolute = (path: string) => (path.startsWith("http") ? path : site.url + path);
const outside = (links: { href: string }[]) => links.map(({ href }) => href).filter((href) => href.startsWith("http"));
const isPart = { "@id": `${site.url}/#website` };
const creator = { "@id": PERSON };

const person = {
  "@type": "Person", "@id": PERSON, name: site.name, alternateName: [site.fullName, "Daniel Hwang", "Hwang Eunchan", site.koreanName],
  givenName: "Eunchan", familyName: "Hwang", url: `${site.url}/`, email: `mailto:${site.email}`,
  jobTitle: "Medical Imaging AI Researcher", description: `${site.positioning} ${site.credentials}.`,
  affiliation: { "@type": "CollegeOrUniversity", name: "Duke University", url: "https://duke.edu/" },
  sameAs: [...outside(socialLinks), "https://ousf.duke.edu/profile/eunchan-hwang/", "https://openreview.net/profile?id=~Eunchan_Hwang1", "https://orcid.org/0009-0001-1444-4169", "https://youngplanetleaders.org/leaders/Eunchan-Hwang"],
  knowsAbout: ["Medical imaging", "Machine learning", "Computer vision", "Tuberculosis screening", "Biomedical engineering", "3D printing", "Prosthetics"],
};
const website = { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name, alternateName: new URL(site.url).host, inLanguage: "en", publisher: creator };

const home = [
  { "@type": "ProfilePage", "@id": `${site.url}/#profile`, url: `${site.url}/`, name: site.name, isPartOf: isPart, mainEntity: creator, primaryImageOfPage: absolute("/prosthetic-hand-square.jpg") },
  { "@type": "Organization", name: "3D CURE", url: "https://3d-cure.us/", founder: creator },
];

const papers = publications.filter(({ status }) => status === "published").map((paper) => ({
  "@type": "ScholarlyArticle", headline: paper.title, name: paper.title, datePublished: String(paper.year), isPartOf: { "@type": "CreativeWork", name: paper.venue },
  author: paper.authors.map((name) => (name === "Hwang, E." ? { "@type": "Person", "@id": PERSON, name: site.name } : { "@type": "Person", name })),
  ...(paper.links.length > 0 && { url: paper.links[0].href, sameAs: outside(paper.links) }),
}));

const listed = { "@type": "ItemList", itemListElement: projects.map((project, i) => ({ "@type": "ListItem", position: i + 1, name: project.title, url: absolute(projectPath(project)) })) };

export const projectDescription = (project: Project) => `${project.line}. ${project.summary ?? [project.problem, project.approach].filter(Boolean).join(" ")}`;

const projectFacts = (project: Project) => [
  { "@type": "CreativeWork", name: project.title, url: absolute(projectPath(project)), description: projectDescription(project), image: absolute(project.image), keywords: project.tags.join(", "), creator, author: creator, isPartOf: isPart, sameAs: outside(project.links) },
  { "@type": "BreadcrumbList", itemListElement: [["Projects", "/projects"], [project.title, projectPath(project)]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })) },
];

/** Every page says who it belongs to; some add what they hold. */
export function structuredData(path: string) {
  const project = projects.find((item) => projectPath(item) === path);
  const own = project ? projectFacts(project) : ({ "/": home, "/research": papers, "/projects": [listed] } as Record<string, object[]>)[path] ?? [];
  return { "@context": "https://schema.org", "@graph": [person, website, ...own] };
}
