import type { PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AssetImage from "@/components/AssetImage";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projectAreas, projects, slug, ui, type Project, type ProjectArea } from "@/data/content";
import Segmented from "./Segmented";
import { useFilter } from "./useFilter";

const CLOSED = "none";
const TILT = 9; // degrees at the edge of a card
const idOf = (project: Project) => slug(project.title);
const ids = [...projects.map(idOf), CLOSED];
const areaOptions = [ui.all, ...projectAreas].map((area) => ({ id: area as ProjectArea | "All", label: area, count: area === ui.all ? projects.length : projects.filter((project) => project.area === area).length }));

/** Lean the card toward the mouse; the CSS leaves touch and reduced motion alone. */
function tilt({ currentTarget: card, clientX, clientY }: PointerEvent<HTMLElement>) {
  const box = card.getBoundingClientRect();
  const x = (clientX - box.left) / box.width - 0.5, y = (clientY - box.top) / box.height - 0.5;
  card.style.setProperty("--tilt-x", `${-y * TILT}deg`);
  card.style.setProperty("--tilt-y", `${x * TILT}deg`);
}
function settle({ currentTarget: card }: PointerEvent<HTMLElement>) {
  card.style.removeProperty("--tilt-x");
  card.style.removeProperty("--tilt-y");
}

function Details({ project, position, onStep }: { project: Project; position: string; onStep: (step: number) => void }) {
  const facts = ([[ui.projectProblem, project.problem], [ui.projectApproach, project.approach], [ui.projectResult, project.result]] as const).filter(([, value]) => value);
  return <>
    <AssetImage key={project.image} src={project.image} alt={project.imageAlt ?? `${project.title} ${ui.projectImage}`} sizes="(min-width: 900px) 620px, 100vw" loading="eager" className="project-photo" />
    <div className="project-text">
      <p className="text-sm text-kicker">{project.tag}</p>
      <DialogTitle className="mt-1.5 text-balance text-[2rem] font-extrabold leading-none tracking-[-0.042em] text-heading">{project.title}</DialogTitle>
      <DialogDescription className="mt-2.5 text-[17px] leading-snug text-supporting">{project.line}</DialogDescription>
      {project.summary && <p className="mt-5 leading-relaxed">{project.summary}</p>}
      {facts.length > 0 && <dl className="facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
    </div>
    <div className="project-foot">
      <div className="chips">{project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="chip chip-strong">{link.label}</a>)}</div>
      <p className="project-tags">{project.tags.join(", ")}</p>
      <div className="stepper">
        <button type="button" className="icon-link" aria-label={ui.previousProject} onClick={() => onStep(-1)}><ChevronLeft aria-hidden size={22} /></button>
        <span aria-live="polite">{position}</span>
        <button type="button" className="icon-link" aria-label={ui.nextProject} onClick={() => onStep(1)}><ChevronRight aria-hidden size={22} /></button>
      </div>
    </div>
  </>;
}

/** A picture, a name and one line each; the whole story opens on click or from a link. */
export default function ProjectSections() {
  const [area, setArea] = useFilter("area", areaOptions.map((option) => option.id), "All");
  const [open, setOpen] = useFilter("project", ids, CLOSED);
  const shown = area === "All" ? projects : projects.filter((project) => project.area === area);
  const current = projects.find((project) => idOf(project) === open);
  // A link can open a project the chosen area leaves out; step through all of them then.
  const run = current && !shown.includes(current) ? projects : shown;
  const index = current ? run.indexOf(current) : -1;
  const step = (by: number) => setOpen(idOf(run[(index + by + run.length) % run.length]));

  return (
    <section aria-label={ui.projects}>
      <Segmented label={ui.projects} options={areaOptions} value={area} onChange={setArea} />
      <ul className="project-grid">{shown.map((project) => (
        <li key={project.title}>
          <button type="button" className="project-card" aria-haspopup="dialog" onClick={() => setOpen(idOf(project))} onPointerMove={tilt} onPointerLeave={settle}>
            <span className="project-cover"><AssetImage src={project.image} alt="" sizes="(min-width: 1024px) 430px, (min-width: 600px) 48vw, calc(100vw - 40px)" /></span>
            <span className="project-name">{project.title}</span>
            <span className="project-line">{project.line}</span>
          </button>
        </li>
      ))}</ul>
      <Dialog open={Boolean(current)} onOpenChange={(visible) => { if (!visible) setOpen(CLOSED); }}>
        {current && <DialogContent className="project-dialog w-[min(100vw-1.5rem,72rem)] max-w-none gap-0 rounded-[1.25rem] bg-card p-0 sm:rounded-[1.25rem]" onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }}>
          <Details project={current} position={`${index + 1} / ${run.length}`} onStep={step} />
        </DialogContent>}
      </Dialog>
    </section>
  );
}
