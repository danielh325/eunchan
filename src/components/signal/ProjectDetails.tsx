import { Suspense, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AssetImage from "@/components/AssetImage";
import { models } from "@/components/models";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { modelOf, ui, type Project } from "@/data/content";
import Segmented from "./Segmented";

type View = "model" | "picture";
const views: { id: View; label: string }[] = [{ id: "model", label: ui.tryIt }, { id: "picture", label: ui.picture }];

/** The picture, or a small working model of the project's idea when there is one. */
function Media({ project, first }: { project: Project; first: View }) {
  const id = modelOf(project);
  const [view, setView] = useState<View>(first);
  const Model = id && models[id];
  return (
    <div className="project-media">
      {Model && view === "model"
        ? <Suspense fallback={<div className="model"><div className="model-view" /></div>}><Model /></Suspense>
        : <AssetImage src={project.image} alt={project.imageAlt ?? `${project.title} ${ui.projectImage}`} sizes="(min-width: 900px) 620px, 100vw" loading="eager" className="project-photo" />}
      {Model && <Segmented<View> label={ui.layout} options={views} value={view} onChange={setView} className="project-views" />}
    </div>
  );
}

/** Shown in the dialog, or as a whole page with the picture first. */
export default function ProjectDetails({ project, position, onStep, page = false }: { project: Project; position: string; onStep: (step: number) => void; page?: boolean }) {
  const [Title, Line] = page ? ["h1", "p"] as const : [DialogTitle, DialogDescription] as const;
  const facts = ([[ui.projectProblem, project.problem], [ui.projectApproach, project.approach], [ui.projectResult, project.result]] as const).filter(([, value]) => value);
  return <>
    <Media key={project.title} project={project} first={page ? "picture" : "model"} />
    <div className="project-text">
      <p className="text-sm text-kicker">{project.tag}</p>
      <Title className="mt-1.5 text-balance text-[2rem] font-extrabold leading-none tracking-[-0.042em] text-heading">{project.title}</Title>
      <Line className="mt-2.5 text-[17px] leading-snug text-supporting">{project.line}</Line>
      {project.summary && <p className="mt-5 leading-relaxed">{project.summary}</p>}
      {facts.length > 0 && <dl className="facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      <p className="project-tags">{project.tags.join(", ")}</p>
      <div className="project-foot">
        <div className="chips">{project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="chip chip-strong">{link.label}</a>)}</div>
        <div className="stepper">
          <button type="button" className="icon-link" aria-label={ui.previousProject} onClick={() => onStep(-1)}><ChevronLeft aria-hidden size={22} /></button>
          <span aria-live="polite">{position}</span>
          <button type="button" className="icon-link" aria-label={ui.nextProject} onClick={() => onStep(1)}><ChevronRight aria-hidden size={22} /></button>
        </div>
      </div>
    </div>
  </>;
}
