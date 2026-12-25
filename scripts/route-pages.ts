// GitHub Pages serves dist/work.html at /work with a 200, where the 404.html fallback answers 404.
// Each copy gets its own title, description and canonical address for search and link previews.
import { readFileSync, writeFileSync } from "node:fs";
import { pages, site, ui } from "../src/data/content";

const home = readFileSync("dist/index.html", "utf8");
writeFileSync("dist/404.html", home);

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function setAttribute(html: string, tag: RegExp, change: (value: string) => string) {
  if (!tag.test(html)) throw new Error(`index.html has no match for ${tag}`);
  return html.replace(tag, (_, before: string, value: string, after: string) => before + change(value) + after);
}

const routes = [...pages.filter((page) => page.path !== "/"), { path: "/cv", title: ui.cv, intro: "" }];
for (const { path, title, intro } of routes) {
  const name = () => escape(`${title} · ${site.name}`);
  const address = (url: string) => url.replace(/\/$/, "") + path;
  let html = setAttribute(home, /(<title>)([^<]*)(<\/title>)/, name);
  html = setAttribute(html, /(<link rel="canonical" href=")([^"]*)(")/, address);
  html = setAttribute(html, /(<meta property="og:url" content=")([^"]*)(")/, address);
  for (const key of ['property="og:title"', 'name="twitter:title"']) html = setAttribute(html, new RegExp(`(<meta ${key} content=")([^"]*)(")`), name);
  if (intro) for (const key of ['name="description"', 'property="og:description"', 'name="twitter:description"']) html = setAttribute(html, new RegExp(`(<meta ${key} content=")([^"]*)(")`), () => escape(intro));
  writeFileSync(`dist${path}.html`, html);
}
