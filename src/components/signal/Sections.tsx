import { toast } from "sonner";
import { presentations, projects, publications, ui, toBibtex, type Publication } from "@/data/content";
import { copyText } from "./useCopyEmail";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import AssetImage from "@/components/AssetImage";

const chip = "rounded-sm border border-border px-2 py-1 font-mono text-sm text-muted-foreground";

function displayAuthor(author: string) {
  return author === "Hwang, E." ? "Eunchan Hwang" : author;
}

function Authors({ authors, placeholder = false }: { authors: string[]; placeholder?: boolean }) {
  return (
    <p className={`leading-relaxed ${placeholder ? "text-xs text-background/70" : "text-base text-muted-foreground"}`}>
      {authors.map((author, index) => (
        <span key={author}>
          {index > 0 && ", "}
          {author === "Hwang, E." ? <strong className={`font-semibold ${placeholder ? "text-background" : "text-foreground"}`}>{displayAuthor(author)}</strong> : displayAuthor(author)}
        </span>
      ))}
    </p>
  );
}

function PublicationSheet({ publication }: { publication: Publication }) {
  const sheet = (
    <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-border bg-primary-foreground shadow-lg transition-transform duration-150 group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:transform-none">
      {publication.image ? (
        <AssetImage
          src={publication.image}
          alt={`${ui.firstPage} ${publication.title}`}
          loading="lazy"
          sizes="(min-width: 768px) 240px, 300px"
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full flex-col bg-primary-foreground p-5 text-left text-background">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-background/60">{publication.venue}</p>
          <p className="mt-8 text-lg font-semibold leading-snug tracking-[-0.02em]">{publication.title}</p>
          <div className="mt-4"><Authors authors={publication.authors} placeholder /></div>
          <p className="mt-auto font-mono text-[10px] text-background/60">{publication.year ?? ui.inPreparation}</p>
        </div>
      )}
    </div>
  );

  if (!publication.image) return sheet;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="group block w-full rounded-sm text-left" aria-label={`${ui.viewFirstPage} ${publication.title}`}>
          {sheet}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[94svh] w-[calc(100vw-2rem)] max-w-4xl overflow-y-auto border-border bg-elevated p-4 md:p-6">
        <DialogTitle className="pr-8 text-lg leading-snug">{publication.title}</DialogTitle>
        <DialogDescription className="sr-only">{`${ui.firstPage} ${publication.title}`}</DialogDescription>
        <AssetImage
          src={publication.image}
          alt={`${ui.firstPage} ${publication.title}`}
          sizes="(min-width: 900px) 850px, calc(100vw - 64px)"
          loading="eager"
          className="mx-auto max-h-[78svh] w-auto max-w-full object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}

function PublicationCard({ publication }: { publication: Publication }) {
  const venueLabel = publication.venue.split(" (")[0];
  const resultChips = publication.chips ?? (publication.chip ? [publication.chip] : []);

  return (
    <article className="grid gap-6 rounded-xl border border-border bg-card p-5 md:grid-cols-[240px_minmax(0,1fr)] md:p-6">
      <div className="mx-auto w-full max-w-[300px] md:max-w-none"><PublicationSheet publication={publication} /></div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-kicker">
          {publication.status === "published" && <span>{venueLabel}</span>}
          {publication.year && !venueLabel.includes(String(publication.year)) && <span className="text-muted-foreground">{publication.year}</span>}
          {publication.status === "in-prep" && <span className="rounded-sm border border-border px-2 py-0.5 text-xs uppercase text-foreground">{ui.inPreparation}</span>}
        </div>
        <h2 className="mt-3 text-2xl leading-tight">{publication.title}</h2>
        <p className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
          {[publication.venue, publication.series, publication.publisher].filter(Boolean).join(" · ")}
        </p>
        {publication.authors.length > 0 && <div className="mt-4"><Authors authors={publication.authors} /></div>}
        {publication.summary && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{publication.summary}</p>}
        {resultChips.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {resultChips.map((result) => <span key={result} className="rounded-sm border border-signal/40 px-2.5 py-1 font-mono text-sm text-foreground">{result}</span>)}
          </div>
        )}
        {(publication.note || publication.citedBy) && (
          <p className="mt-3 font-mono text-sm text-muted-foreground">
            {publication.note}{publication.note && publication.citedBy ? " · " : ""}{publication.citedBy ? `${ui.citedBy} ${publication.citedBy}` : ""}
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {publication.links.map((link) => (
            <Button key={link.href} asChild variant="outline" size="sm" className="border-cta-border bg-transparent font-mono text-xs text-foreground hover:bg-elevated hover:text-foreground">
              <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="border-cta-border bg-transparent font-mono text-xs text-foreground hover:bg-elevated hover:text-foreground"
            onClick={async () => { if (await copyText(toBibtex(publication))) toast.success(ui.bibtexCopied); }}
          >
            {ui.bibtex}
          </Button>
        </div>
      </div>
    </article>
  );
}

export function Research() {
  return (
    <section id="research" className="record-section">
      <div className="space-y-5">
        {publications.map((publication) => <PublicationCard key={publication.key} publication={publication} />)}
      </div>
      <p className="mt-6 font-mono text-sm text-muted-foreground"><span className="text-amber">{ui.presentations}</span> {presentations}</p>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="record-section">
      <div className="grid items-start gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className={`overflow-hidden rounded-xl border border-border bg-card ${project.images ? "md:col-span-2" : ""}`}>
            {project.image && <AssetImage src={project.image} alt={project.imageAlt ?? `${project.title} project image`} loading="lazy" sizes="(min-width: 768px) 540px, calc(100vw - 40px)" className="h-48 w-full object-cover" />}
            <div className="p-5 md:p-6">
              <p className="font-mono text-sm uppercase tracking-[0.15em] text-amber">{project.tag}</p>
              <h3 className="mt-2 text-3xl">{project.title}</h3>
              {project.summary && <p className="mt-3 max-w-4xl text-base leading-relaxed text-muted-foreground">{project.summary}</p>}
              <dl className="mt-4 space-y-3 text-base">
                {([["problem", project.problem], ["approach", project.approach], ["result", project.result]] as const).filter(([, value]) => value).map(([key, value]) => (
                  <div key={key} className="grid gap-1 sm:grid-cols-[85px_minmax(0,1fr)] sm:gap-3">
                    <dt className="font-mono text-sm leading-6 text-muted-foreground">{key}</dt>
                    <dd className={`leading-relaxed ${key === "result" ? "text-foreground" : "text-muted-foreground"}`}>{value}</dd>
                  </div>
                ))}
              </dl>
              {project.images && (
                <div className="mx-auto mt-7 grid max-w-3xl grid-cols-2 gap-3 md:gap-6">
                  {project.images.map((image, index) => (
                    <div key={image} className="rounded-[24px] border border-border bg-elevated p-1.5 shadow-lg md:rounded-[32px] md:p-2">
                      <AssetImage
                        src={image}
                        alt={project.imageAlts?.[index] ?? `${project.title} project image ${index + 1}`}
                        loading="lazy"
                        sizes="(min-width: 768px) 360px, calc((100vw - 100px) / 2)"
                        className="aspect-[414/900] w-full rounded-[18px] object-contain md:rounded-[24px]"
                      />
                    </div>
                  ))}
                </div>
              )}
              {project.diagram && (
                <div className="mt-5 overflow-hidden rounded-lg bg-primary-foreground p-3 md:p-5">
                  <AssetImage src={project.diagram} alt={project.diagramAlt ?? `${project.title} architecture`} loading="lazy" sizes="(min-width: 1180px) 1012px, calc(100vw - 120px)" className="h-auto w-full object-contain" />
                </div>
              )}
              {project.tags.length > 0 && <div className="mt-5 flex flex-wrap gap-1.5">{project.tags.map((tag) => <span key={tag} className={chip}>{tag}</span>)}</div>}
              {project.links.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-4">
                  {project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-signal hover:underline">{link.label}</a>)}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
