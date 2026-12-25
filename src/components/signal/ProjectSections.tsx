import { useRef, type KeyboardEvent } from "react";
import StageSlot from "@/components/stage/StageSlot";
import AssetImage from "@/components/AssetImage";
import { projectAreas, projects, slug, ui, type Project, type ProjectArea } from "@/data/content";
import { useLite } from "./lite";
import ProjectIllustration from "./ProjectIllustration";
import Segmented from "./Segmented";
import { useFilter } from "./useFilter";

const idOf = (project: Project) => slug(project.title);
const ids = projects.map(idOf);
const areaOptions = [ui.all, ...projectAreas].map((area) => ({ id: area as ProjectArea | "All", label: area, count: area === ui.all ? projects.length : projects.filter((project) => project.area === area).length }));

function Picture({ project }: { project: Project }) {
  return project.image
    ? <AssetImage src={project.image} alt={project.imageAlt ?? `${project.title} ${ui.projectImage}`} sizes="(min-width: 769px) 620px, calc(100vw - 40px)" className="aspect-[16/9] w-full rounded-xl object-cover" />
    : project.illustration ? <ProjectIllustration kind={project.illustration} /> : null;
}

function Detail({ project }: { project: Project }) {
  const facts = ([[ui.projectProblem, project.problem], [ui.projectApproach, project.approach], [ui.projectResult, project.result]] as const).filter(([, value]) => value);
  return <>
    {project.summary && <p className="max-w-[62ch] text-[17px] leading-relaxed">{project.summary}</p>}
    {facts.length > 0 && <dl className="facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
      <p className="text-[15px] text-muted-foreground">{project.tags.join(", ")}</p>
      <div className="chips">{project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="chip chip-strong">{link.label}</a>)}</div>
    </div>
  </>;
}

export default function ProjectSections() {
  const [area, setArea] = useFilter("area", areaOptions.map((option) => option.id), "All");
  const [chosen, setChosen] = useFilter("project", ids, ids[0]);
  const { lite } = useLite();
  const list = useRef<HTMLOListElement>(null);
  const shown = area === "All" ? projects : projects.filter((project) => project.area === area);
  const current = shown.find((project) => idOf(project) === chosen) ?? shown[0];

  function onArrow(event: KeyboardEvent) {
    const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = shown[(shown.indexOf(current) + step + shown.length) % shown.length];
    setChosen(idOf(next));
    list.current?.querySelector<HTMLButtonElement>(`[data-project="${idOf(next)}"]`)?.focus({ preventScroll: true });
  }

  return (
    <section aria-label={ui.projects} className="projects">
      <Segmented label={ui.projects} options={areaOptions} value={area} onChange={setArea} className="projects-filter" />
      <ol ref={list} className="project-list" onKeyDown={onArrow}>
        {shown.map((project) => {
          const on = project === current;
          return (
            <li key={project.title}>
              <button type="button" data-project={idOf(project)} aria-current={on || undefined} aria-expanded={on} onClick={() => setChosen(idOf(project))}>
                <span className="row-title">{project.title}</span><span className="row-sub">{project.tag}</span>
              </button>
              {on && <div className="project-inline">{!lite && <div className="project-inline-picture"><Picture project={project} /></div>}<Detail project={project} /></div>}
            </li>
          );
        })}
      </ol>
      <div className="project-view">
        <StageSlot className="project-stage" fallback={<Picture project={current} />}
          view={{ kind: "tokens", layout: "shelf", selected: idOf(current), onPick: setChosen, items: shown.map((project) => ({ id: idOf(project), label: project.title, image: project.image, illustration: project.illustration })) }} />
        <article className="project-panel glass" aria-live="polite">
          <p className="text-sm text-kicker">{current.tag}</p>
          <h2 className="section-title mb-4 mt-1">{current.title}</h2>
          <Detail project={current} />
        </article>
        {!lite && <p className="stage-hint project-hint">{ui.shelfHint}</p>}
      </div>
    </section>
  );
}
