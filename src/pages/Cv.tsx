import { Link } from "react-router-dom";
import { about, honors, presentations, projects, publications, site, skills, work, workMore } from "@/data/content";

/** Plain, printable text version of the whole site — no canvas, no animation. */
const Cv = () => (
  <main className="cv-page mx-auto max-w-3xl px-6 py-12 text-sm leading-relaxed">
    <p className="mb-6 font-mono text-xs print:hidden"><Link to="/" className="text-signal hover:underline">← interactive version</Link> · <button onClick={() => window.print()} className="text-signal hover:underline">print</button></p>
    <h1 className="font-display text-4xl font-bold">{site.name}</h1>
    <p className="mt-1">{site.tagline}</p>
    <p className="mt-1 text-muted-foreground">{site.credentials}</p>
    <p className="mt-2 font-mono text-xs">
      <a href={`mailto:${site.email}`}>{site.email}</a> · <a href={site.github}>github.com/danielh325</a> · <a href={site.linkedin}>linkedin.com/in/eunchan-hwang</a> · <a href={site.scholar}>Google Scholar</a> · <a href={site.resume}>Résumé PDF</a>
    </p>

    <h2 className="mt-10 border-b border-border pb-1 font-display text-xl font-bold">Experience</h2>
    {[...work, ...workMore].map((w) => (
      <section key={w.org} className="mt-4 break-inside-avoid">
        <p><strong>{w.org}</strong> — {w.role}{w.dates && <span className="text-muted-foreground"> · {w.dates}</span>}{w.location && <span className="text-muted-foreground"> · {w.location}</span>}</p>
        {w.impact && <p className="text-muted-foreground">{w.impact}</p>}
        <ul className="ml-5 list-disc text-muted-foreground">{w.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
      </section>
    ))}

    <h2 className="mt-10 border-b border-border pb-1 font-display text-xl font-bold">Publications</h2>
    <ol className="ml-5 mt-3 list-decimal space-y-2">
      {publications.map((p) => (
        <li key={p.key}>
          {p.authors.map((a, i) => <span key={a}>{i > 0 && ", "}{a === "Hwang, E." ? <strong>{a}</strong> : a}</span>)}{p.authors.length > 0 && " "}
          “{p.title}.” {p.venue}{p.publisher ? `, ${p.publisher}` : ""}{p.series ? ` ${p.series}` : ""}{p.year && !p.venue.includes(String(p.year)) ? `, ${p.year}` : ""}.
          {p.chip && <span className="text-muted-foreground"> [{p.chip}]</span>}
          {p.links.map((l) => <a key={l.href} href={l.href} className="ml-1 underline">{l.label}</a>)}
        </li>
      ))}
    </ol>
    <p className="mt-2 text-muted-foreground">Presentations: {presentations}</p>

    <h2 className="mt-10 border-b border-border pb-1 font-display text-xl font-bold">Projects</h2>
    {projects.map((p) => (
      <p key={p.title} className="mt-3 break-inside-avoid"><strong>{p.title}</strong> — {p.summary ?? `${p.problem ?? ""} ${p.approach ?? ""}`} {p.result && <em>{p.result}</em>} {p.links.map((l) => <a key={l.href} href={l.href} className="ml-1 underline">{l.href.replace(/^https?:\/\//, "")}</a>)}</p>
    ))}

    <h2 className="mt-10 border-b border-border pb-1 font-display text-xl font-bold">Skills</h2>
    <ul className="mt-3 space-y-1">{skills.map((g) => <li key={g.group}><strong>{g.group}:</strong> {g.items.join(", ")}</li>)}</ul>

    <h2 className="mt-10 border-b border-border pb-1 font-display text-xl font-bold">Honors</h2>
    <ul className="ml-5 mt-3 list-disc">{honors.map((h) => <li key={h}>{h}</li>)}</ul>

    <h2 className="mt-10 border-b border-border pb-1 font-display text-xl font-bold">About</h2>
    <p className="mt-3">{about}</p>
  </main>
);

export default Cv;
