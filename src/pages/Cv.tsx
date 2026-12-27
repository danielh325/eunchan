import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { about, chapters, education, experienceGroups, honors, presentations, programs, projects, publications, site, skills, socialLinks, ui } from "@/data/content";

/** Plain printable record, sharing the authoritative typed content with the interactive pages. */
const Cv = () => (
  <main id="main-content" tabIndex={-1} className="cv-page mx-auto max-w-4xl px-6 pb-16 pt-28 text-base leading-relaxed">
    <div className="cv-tools mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden"><Link to="/" className="text-signal hover:underline">{ui.interactive}</Link><Button variant="outline" onClick={() => window.print()}>{ui.print}</Button></div>
    <h1 className="text-4xl">{site.name}</h1>
    <p className="mt-2 text-muted-foreground">{site.fullName}, <span lang="ko">{site.koreanName}</span></p>
    <p className="mt-3">{site.positioning}</p><p className="mt-2 text-muted-foreground">{site.credentials}</p>
    <div className="mt-4 flex flex-wrap gap-4">{socialLinks.map((s) => <a key={s.href} href={s.href} className="text-signal underline">{s.icon === "email" ? site.email : s.label}</a>)}<a href={site.resume} className="text-signal underline">{ui.resumePdf}</a></div>
    <h2 className="mt-12 border-b border-border pb-3 text-3xl">{ui.education}</h2>
    {education.map((e) => <section key={e.institution} className="mt-5 break-inside-avoid"><h3 className="text-lg font-semibold">{e.institution}</h3><p>{e.degree}, {e.dates}</p>{e.detail && <p className="text-muted-foreground">{e.detail}</p>}{e.activities && <p className="mt-2 text-muted-foreground">{ui.activities}: {e.activities.join(", ")}</p>}</section>)}
    <h2 className="mt-12 border-b border-border pb-3 text-3xl">{ui.experience}</h2>
    {experienceGroups.map((g) => <section key={g.id} className="mt-8"><h3 className="text-2xl">{g.title}</h3>{g.items.map((w) => <article key={`${w.org}-${w.role}`} className="mt-5 break-inside-avoid"><p><strong>{w.role}</strong>, {w.org}</p><p className="text-muted-foreground">{[w.dates, w.location, w.employment, w.pi ? `${ui.pi} ${w.pi}` : undefined].filter(Boolean).join(", ")}</p>{w.impact && <p className="mt-1 text-muted-foreground">{w.impact}</p>}{w.bullets.map((b) => <p key={b} className="text-muted-foreground">{b}</p>)}</article>)}</section>)}
    <h2 className="mt-12 border-b border-border pb-3 text-3xl">{ui.publications}</h2>
    <ol className="ml-5 mt-5 list-decimal space-y-4">{publications.map((p) => <li key={p.key}>{p.authors.join(", ")}{p.authors.length > 0 && " "}{p.title}. {p.venue}{p.publisher ? `, ${p.publisher}` : ""}{p.series ? ` ${p.series}` : ""}{p.year && !p.venue.includes(String(p.year)) ? `, ${p.year}` : ""}.{p.results && <span className="text-muted-foreground"> [{p.results.map(({ label, value }) => `${label} ${value}`).join(", ")}]</span>}{p.links.map((l) => <a key={l.href} href={l.href} className="ml-2 text-signal underline">{l.label}</a>)}</li>)}</ol>
    <p className="mt-4 text-muted-foreground">{ui.presentations} {presentations}</p>
    <h2 className="mt-12 border-b border-border pb-3 text-3xl">{ui.projects}</h2>
    {projects.map((p) => <section key={p.title} className="mt-5 break-inside-avoid"><h3 className="text-lg font-semibold">{p.title}</h3><p>{p.summary ?? `${p.problem ?? ""} ${p.approach ?? ""}`} {p.result && <em>{p.result}</em>} {p.links.map((l) => <a key={l.href} href={l.href} className="ml-2 text-signal underline">{l.label}</a>)}</p></section>)}
    <h2 className="mt-12 border-b border-border pb-3 text-3xl">{ui.skills}</h2><ul className="mt-5 space-y-3">{skills.map((g) => <li key={g.group}><strong>{g.group}:</strong> {g.items.join(", ")}</li>)}</ul>
    <h2 className="mt-12 border-b border-border pb-3 text-3xl">{ui.honors}</h2><ul className="ml-5 mt-5 list-disc space-y-3">{honors.map((h) => <li key={h}>{h}</li>)}</ul>
    <h2 className="mt-12 border-b border-border pb-3 text-3xl">{ui.certifications}</h2><ul className="mt-5 space-y-3">{programs.map((p) => <li key={p.title}>{[p.title, p.issuer, p.year].filter(Boolean).join(", ")}</li>)}</ul>
    <h2 className="mt-12 border-b border-border pb-3 text-3xl">{ui.about}</h2><p className="mt-5">{about}</p>
    {chapters.find((chapter) => chapter.id === "origins")?.body.map((paragraph) => <p key={paragraph} className="mt-3">{paragraph}</p>)}
  </main>
);
export default Cv;
