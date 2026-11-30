import { Link } from "react-router-dom";
import { about, pages, site, ui } from "@/data/content";
import { ContactRow } from "./Story";

export default function HomeClosing() {
  return (
    <section className="relative mx-auto max-w-5xl border-t border-border/60 px-5 py-16 md:px-10">
      <h2 className="font-display text-3xl font-bold">{ui.about}</h2>
      <div className="mt-5 flex items-start gap-5">
        <img src={site.profilePhoto} alt={site.name} loading="lazy" className="hidden h-28 w-24 shrink-0 rounded-md object-cover object-top sm:block" />
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{about}</p>
      </div>
      <div className="mt-7"><ContactRow /></div>
      <div className="mt-10 grid gap-3 md:grid-cols-2">
        {pages.filter((p) => p.id !== "story").map((p) => (
          <Link key={p.id} to={p.path} className="group flex items-start justify-between gap-4 rounded-md border border-border bg-card/60 px-4 py-4 transition-colors hover:border-signal">
            <span className="text-sm leading-relaxed"><strong className="font-semibold text-foreground">{p.title}: </strong><span className="text-muted-foreground">{p.preview}</span></span>
            <span aria-hidden className="text-signal">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}