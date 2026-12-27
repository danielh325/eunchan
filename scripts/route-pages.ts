// Writes each page's finished HTML, so text and layout show before any JavaScript arrives.
// GitHub Pages serves dist/work.html at /work with a 200, where the 404.html fallback answers 404.
// Each copy gets its own title, description and canonical address for search and link previews.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { STACKED } from "../src/components/signal/framing";
import { pages, projectPath, projects, site, ui } from "../src/data/content";
import { projectDescription, structuredData } from "../src/data/structuredData";

type Chunk = { file: string; imports?: string[]; isEntry?: boolean };
const { render } = await import("../dist-ssr/entry-server.js") as { render: (path: string) => Promise<string> };
const manifest: Record<string, Chunk> = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
const base = (process.env.BASE_PATH ?? "/").replace(/\/*$/, "/");

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replaceOnce(html: string, tag: string | RegExp, change: (...match: string[]) => string) {
  if (typeof tag === "string" ? !html.includes(tag) : !tag.test(html)) throw new Error(`index.html has no match for ${tag}`);
  return html.replace(tag, change);
}
const setAttribute = (html: string, tag: RegExp, change: (value: string) => string) =>
  replaceOnce(html, tag, (_, before, value, after) => before + change(value) + after);

/** A lazy module's file and everything it needs beyond the entry script. */
function filesFor(source: string): string[] {
  const chunk = manifest[source];
  if (!chunk) throw new Error(`The build has no chunk for ${source}`);
  return chunk.isEntry ? [] : [chunk.file, ...(chunk.imports ?? []).flatMap(filesFor)];
}
const preload = (source: string, priority: string) => [...new Set(filesFor(source))]
  .map((file) => `<link rel="modulepreload" crossorigin href="${base}${file}" fetchpriority="${priority}">`).join("");

const content = "src/pages/ContentPage.tsx";
const pageSources: Record<string, string[]> = {
  work: [content, "src/components/signal/WorkSections.tsx"], research: [content, "src/components/signal/ResearchSections.tsx"],
  projects: [content, "src/components/signal/ProjectSections.tsx"], awards: [content, "src/components/signal/AwardSections.tsx"],
  gallery: [content, "src/components/GallerySection.tsx"], project: ["src/pages/ProjectPage.tsx"], cv: ["src/pages/Cv.tsx"], missing: ["src/pages/NotFound.tsx"],
};

// The styles go inside the page: one request fewer, and a cached copy never loses them.
const shell = replaceOnce(readFileSync("dist/index.html", "utf8"), /<link rel="stylesheet" crossorigin href="([^"]*)">/,
  (_, href) => `<style>${readFileSync(`dist/${href.slice(base.length)}`, "utf8")}</style>`);

// The opening hand's picture is asked for before anything else, one file per layout.
const handPicture = [["stacked", STACKED], ["wide", "(min-width: 1101px), (min-width: 769px) and (orientation: landscape)"]].map(([name, media]) =>
  `<link rel="preload" as="image" type="image/avif" href="${base}hero-hand-${name}.avif" media="${media}" fetchpriority="high">`).join("");

async function finish(html: string, path: string, id: string) {
  const body = await render(path);
  if (body.includes(`>${ui.loading}<`)) throw new Error(`${path} was written before its content loaded`);
  const own = (pageSources[id] ?? []).map((source) => preload(source, "high")).join("");
  html = replaceOnce(html, "<html ", () => `<html data-page="${id === "project" ? "projects" : id}" `);
  if (id !== "missing") html = replaceOnce(html, "</head>", () => `<script type="application/ld+json">${JSON.stringify(structuredData(path)).replace(/</g, "\\u003c")}</script></head>`);
  if (id === "story") html = replaceOnce(html, "<style>", () => `${handPicture}<style>`);
  html = replaceOnce(html, "</head>", () => `${own}${preload("src/components/stage/Stage.tsx", "low")}</head>`);
  return replaceOnce(html, '<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

if (!shell.includes(`<title>${ui.homeTitle}</title>`)) throw new Error("index.html and ui.homeTitle name the home page differently");
writeFileSync("dist/index.html", await finish(shell, "/", "story"));
writeFileSync("dist/404.html", await finish(shell, "/404", "missing"));

type Route = { id: string; path: string; title: string; intro: string; image?: string };
const routes: Route[] = [
  ...pages.filter((page) => page.path !== "/"),
  { id: "cv", path: "/cv", title: ui.cv, intro: `The full record of ${site.name}: education, research, papers, projects and awards.` },
  ...projects.map((project) => ({ id: "project", path: projectPath(project), title: project.title, intro: projectDescription(project), image: project.image })),
];
mkdirSync("dist/projects");
for (const { id, path, title, intro, image } of routes) {
  const name = () => escape(`${title} | ${site.name}`);
  const address = (url: string) => url.replace(/\/$/, "") + path;
  let html = setAttribute(shell, /(<title>)([^<]*)(<\/title>)/, name);
  html = setAttribute(html, /(<link rel="canonical" href=")([^"]*)(")/, address);
  html = setAttribute(html, /(<meta property="og:url" content=")([^"]*)(")/, address);
  for (const key of ['property="og:title"', 'name="twitter:title"']) html = setAttribute(html, new RegExp(`(<meta ${key} content=")([^"]*)(")`), name);
  if (image) for (const key of ['property="og:image"', 'name="twitter:image"']) html = setAttribute(html, new RegExp(`(<meta ${key} content=")([^"]*)(")`), () => site.url + image);
  for (const key of ['name="description"', 'property="og:description"', 'name="twitter:description"']) html = setAttribute(html, new RegExp(`(<meta ${key} content=")([^"]*)(")`), () => escape(intro));
  writeFileSync(`dist${path}.html`, await finish(html, path, id));
}

// The list of pages search engines should visit.
const addresses = ["/", ...routes.map(({ path }) => path)].map((path) => `  <url><loc>${site.url}${path}</loc></url>`);
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${addresses.join("\n")}\n</urlset>\n`);
rmSync("dist/.vite", { recursive: true });
