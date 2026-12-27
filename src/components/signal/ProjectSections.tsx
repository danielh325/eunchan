import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import AssetImage from "@/components/AssetImage";
import { areaColours } from "@/components/stage/areaColours";
import StageSlot from "@/components/stage/StageSlot";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { modelOf, projectAreas, projectPath, projects, slug, ui, type Project } from "@/data/content";
import { useLite } from "./lite";
import ProjectDetails from "./ProjectDetails";
import { useFilter } from "./useFilter";

const CLOSED = "none";
const HOVER_MS = 110; // a pause on a name, not a pass over it
const count = projects.length;
const ids = projects.map((project) => slug(project.title));
const cards = projects.map((project, i) => ({ id: ids[i], image: project.image, label: project.title, colour: areaColours[project.area] }));
const byArea = projectAreas.map((area) => ({ area, colour: areaColours[area], items: projects.map((project, index) => ({ project, index })).filter(({ project }) => project.area === area) }));

/** The arrow keys turn the table or step through the open project. */
function onArrows(event: KeyboardEvent, step: (by: number) => void) {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  if (event.target instanceof HTMLInputElement) return; // a slider keeps its own arrow keys
  event.preventDefault();
  step(event.key === "ArrowLeft" ? -1 : 1);
}

/** Without 3D: every picture at once. */
function Grid({ onOpen }: { onOpen: (index: number) => void }) {
  return <ul className="project-grid">{projects.map((project, i) => (
    <li key={project.title}>
      <button type="button" className="project-card" aria-haspopup="dialog" onClick={() => onOpen(i)}>
        <span className="project-cover"><AssetImage src={project.image} alt="" sizes="(min-width: 1024px) 430px, (min-width: 600px) 48vw, calc(100vw - 40px)" /></span>
        <span className="project-name">{project.title}</span>
        <span className="project-line">{project.line}</span>
      </button>
    </li>
  ))}</ul>;
}

function Caption({ project, index, onStep, onOpen }: { project: Project; index: number; onStep: (by: number) => void; onOpen: () => void }) {
  const model = modelOf(project), [link] = project.links;
  return (
    <div className="drum-caption">
      <button type="button" className="icon-link" aria-label={ui.previousProject} onClick={() => onStep(-1)}><ChevronLeft aria-hidden size={26} /></button>
      <div key={project.title} className="drum-words" aria-live="polite">
        <h2>{project.title}</h2>
        <p>{project.line}</p>
      </div>
      <button type="button" className="icon-link" aria-label={ui.nextProject} onClick={() => onStep(1)}><ChevronRight aria-hidden size={26} /></button>
      <div className="drum-actions">
        <button type="button" className="action action-primary" aria-haspopup="dialog" onClick={onOpen}>{model ? <><Play aria-hidden size={16} fill="currentColor" />{ui.tryIt}</> : ui.details}</button>
        <a href={link.href} target="_blank" rel="noopener noreferrer" className="action">{link.label}</a>
      </div>
      <p className="stage-hint">{ui.drumHint} ({index + 1} / {count})</p>
    </div>
  );
}

/** Every name, sorted by kind. Resting on one brings it to the front; clicking opens it. */
function Index({ front, onFront, onOpen }: { front: number; onFront: (index: number) => void; onOpen: (index: number) => void }) {
  const rest = useRef<ReturnType<typeof setTimeout>>();
  const leave = () => clearTimeout(rest.current);
  const enter = (event: PointerEvent, index: number) => { leave(); if (event.pointerType === "mouse") rest.current = setTimeout(() => onFront(index), HOVER_MS); };
  useEffect(() => leave, []);
  // Each name is a real link, so search engines and new tabs reach its page; a plain click stays here.
  const pick = (event: MouseEvent, index: number) => {
    leave();
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    onFront(index);
    onOpen(index);
  };
  return (
    <section className="section">
    <h2 className="section-title">{ui.allProjects}</h2>
    <nav className="drum-index quarters" aria-label={ui.allProjects}>
      {byArea.map(({ area, colour, items }) => <section key={area} style={{ "--area": colour } as React.CSSProperties}>
        <h3 className="group-label">{area}</h3>
        <ul>{items.map(({ project, index }) => <li key={project.title}>
          <Link to={projectPath(project)} aria-haspopup="dialog" aria-current={index === front || undefined} onPointerEnter={(event) => enter(event, index)} onPointerLeave={leave} onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) onFront(index); }} onClick={(event) => pick(event, index)}>
            {project.title}{modelOf(project) && <Play role="img" aria-label={ui.tryIt} size={11} fill="currentColor" />}
          </Link>
        </li>)}</ul>
      </section>)}
    </nav>
    </section>
  );
}

/** One turntable holds every project; the names below turn it, and everything else waits behind a click. */
export default function ProjectSections() {
  const { lite } = useLite();
  const [openId, setOpenId] = useFilter("project", [...ids, CLOSED], CLOSED);
  const opened = ids.indexOf(openId);
  const [front, setFront] = useState(Math.max(0, opened));
  const [live, setLive] = useState(false);
  const open = (index: number) => setOpenId(ids[index]);
  const turn = (by: number) => setFront((front + by + count) % count);
  const step = (by: number) => { const next = (opened + by + count) % count; setFront(next); open(next); };
  // A link or the search can open a project while the page is already here.
  useEffect(() => { if (opened >= 0) setFront(opened); }, [opened]);

  return (
    <section aria-label={ui.projects}>
      {lite ? <Grid onOpen={open} /> : <>
        <div onKeyDown={(event) => onArrows(event, turn)}>
          <div className="drum">
            <StageSlot className="drum-slot" view={{ kind: "drum", cards, active: front, onActive: setFront, onOpen: open, onReady: () => setLive(true) }} />
            {/* The first picture, where the 3D card will stand, until the 3D is ready. */}
            <AssetImage src={projects[0].image} alt="" loading="eager" fetchPriority="high" sizes="(min-width: 900px) min(650px, 54svh), 92vw" className="drum-still" data-gone={live || front !== 0 || undefined} />
          </div>
          <Caption project={projects[front]} index={front} onStep={turn} onOpen={() => open(front)} />
        </div>
        <Index front={front} onFront={setFront} onOpen={open} />
      </>}
      <Dialog open={opened >= 0} onOpenChange={(visible) => { if (!visible) setOpenId(CLOSED); }}>
        {opened >= 0 && <DialogContent className="project-dialog w-[min(100vw-1.5rem,76rem)] max-w-none gap-0 rounded-[1.25rem] bg-card p-0 sm:rounded-[1.25rem]" onKeyDown={(event) => onArrows(event, step)}>
          <ProjectDetails project={projects[opened]} position={`${opened + 1} / ${count}`} onStep={step} />
        </DialogContent>}
      </Dialog>
    </section>
  );
}
