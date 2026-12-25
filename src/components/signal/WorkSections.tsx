import { useMemo, useState } from "react";
import { landPoints } from "@/components/stage/landmask";
import StageSlot from "@/components/stage/StageSlot";
import { education, placeOf, skills, ui, workPlaces } from "@/data/content";
import { roles } from "@/data/timeline";
import CareerPrint, { useRole } from "./CareerPrint";
import OrgLogo from "./OrgLogo";
import { useLite } from "./lite";

const words = skills.flatMap((group) => group.items.map((label) => ({ label, group: group.group })));
const rolesAt = (place: string) => roles.filter(({ item }) => placeOf(item.org, item.location) === place).reverse();
const schoolsAt = (place: string) => education.filter((item) => placeOf(item.institution) === place);

/** Every place in the record as a flat dot map, used when WebGL is off. */
function PlaceMap({ active }: { active: string }) {
  const land = useMemo(() => landPoints(5).map(([lat, lon]) => `M${lon.toFixed(1)} ${-lat}h.01`).join(""), []);
  return (
    <svg viewBox="-180 -80 360 140" className="h-full w-full" aria-hidden>
      <path d={land} className="text-muted-foreground" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
      {workPlaces.map((place) => <g key={place.name} className={active === place.name ? "text-kicker" : "text-signal"}>
        <circle cx={place.lon} cy={-place.lat} r={active === place.name ? 5 : 3} fill="currentColor" />
        <text x={place.lon + 7} y={-place.lat + 3} fontSize="9" fill="currentColor">{place.name}</text>
      </g>)}
    </svg>
  );
}

function Places() {
  const { lite } = useLite();
  const [, setRole] = useRole();
  const [place, setPlace] = useState(workPlaces[0].name);
  function showRole(id: string) {
    setRole(id);
    document.getElementById("experience")?.scrollIntoView();
  }
  return (
    <aside className="places" aria-label={ui.places}>
      <StageSlot view={{ kind: "globe", active: place, onPick: setPlace }} className={lite ? "w-full" : "places-globe"} fallback={<PlaceMap active={place} />} />
      <div className="places-side">
        <div role="group" aria-label={ui.places} className="chips">{workPlaces.map(({ name }) => (
          <button key={name} type="button" className="chip" aria-pressed={place === name} onClick={() => setPlace(name)}>{name} <span className="seg-count">{rolesAt(name).length + schoolsAt(name).length}</span></button>
        ))}</div>
        <ul className="places-list" aria-live="polite">
          {rolesAt(place).map(({ id, item }) => <li key={id}><button type="button" className="text-link" onClick={() => showRole(id)}>{item.org}</button><span className="row-sub">{item.role}</span></li>)}
          {schoolsAt(place).map((item) => <li key={item.institution}><span className="row-title">{item.institution}</span><span className="row-sub">{item.degree}</span></li>)}
        </ul>
      </div>
    </aside>
  );
}

export default function WorkSections() {
  const { lite } = useLite();
  const [skill, setSkill] = useState<string | null>(null);
  const pickSkill = (group: string) => setSkill((now) => now === group ? null : group);

  return <>
    <CareerPrint />
    <section id="education" className="band">
      <h2 className="group-title">{ui.education}</h2>
      <ol className="grid gap-x-10 gap-y-8 md:grid-cols-3">{education.map((item) => (
        <li key={item.institution}>
          <OrgLogo name={item.institution} src={item.logo} />
          <h3 className="row-title mt-3">{item.institution}</h3>
          <p className="mt-1">{item.degree}</p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">{item.dates}</p>
          {item.detail && <p className="mt-2 text-[15px] text-supporting">{item.detail}</p>}
          {item.activities && <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground"><span className="sr-only">{ui.activities}: </span>{item.activities.join(", ")}</p>}
        </li>
      ))}</ol>
    </section>
    <section id="places" className="band">
      <h2 className="group-title">{ui.places}</h2>
      <Places />
    </section>
    <section id="skills" className="band">
      <h2 className="group-title">{ui.toolkit}</h2>
      <div className={lite ? "" : "toolkit"}>
        {!lite && <div><StageSlot view={{ kind: "words", words, active: skill, onPick: pickSkill }} className="toolkit-words" /><p className="stage-hint text-center">{ui.wordsHint}</p></div>}
        <dl className={`grid content-center gap-x-10 gap-y-6 sm:grid-cols-2 ${lite ? "md:grid-cols-3" : ""}`}>{skills.map((group) => (
          <div key={group.group} className="fade-dim" data-dim={skill !== null && skill !== group.group || undefined}>
            <dt className="row-title">{lite ? group.group : <button type="button" className="toolkit-group" aria-pressed={skill === group.group} onClick={() => pickSkill(group.group)}>{group.group}</button>}</dt>
            <dd className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{group.items.join(", ")}</dd>
          </div>
        ))}</dl>
      </div>
    </section>
  </>;
}
