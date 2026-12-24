import { useMemo, useState } from "react";
import { landPoints } from "@/components/stage/landmask";
import StageSlot from "@/components/stage/StageSlot";
import { education, experienceGroups, placeOf, skills, slug, ui, work, workPlaces, type WorkItem } from "@/data/content";
import OrgLogo from "./OrgLogo";
import Row from "./Row";
import { useLite } from "./lite";
import { useFilter } from "./useFilter";

const roleId = (item: WorkItem) => slug(`${item.org.split(",")[0]} ${item.role}`);
const words = skills.flatMap((group) => group.items.map((label) => ({ label, group: group.group })));
const NONE = "";
const roleIds = [NONE, ...work.map(roleId)];

function RoleRow({ item, open, dim, onToggle }: { item: WorkItem; open: boolean; dim: boolean; onToggle: () => void }) {
  const current = item.dates.endsWith("Present");
  const bullets = item.bullets.filter((bullet) => bullet.trim() !== item.impact?.trim());
  const meta = [item.location, item.employment, item.pi ? `${ui.pi} ${item.pi}` : undefined].filter(Boolean);
  return (
    <Row id={roleId(item)} open={open} dim={dim} onToggle={onToggle}
      lead={<OrgLogo name={item.org} src={item.logo} />}
      title={item.org} sub={item.role} note={item.impact}
      end={<span className={current ? "text-signal" : undefined}>{item.dates}</span>}>
      {(meta.length > 0 || bullets.length > 0) && <>
        {bullets.length > 0 && <ul className="mb-3 space-y-1.5">{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
        {meta.length > 0 && <p className="text-muted-foreground">{meta.join(" · ")}</p>}
      </>}
    </Row>
  );
}

/** Every place in the record as a flat dot map, used when WebGL is off. */
function PlaceMap({ active }: { active: string | null }) {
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

export default function WorkSections() {
  const { lite } = useLite();
  const [role, setRole] = useFilter("role", roleIds, NONE);
  const [chosen, setChosen] = useState<string | null>(null);
  const [skill, setSkill] = useState<string | null>(null);
  const pickSkill = (group: string) => setSkill((now) => now === group ? null : group);
  const openRole = work.find((item) => role && roleId(item) === role);
  const active = chosen ?? (openRole ? placeOf(openRole.org, openRole.location) : null);
  const countAt = (name: string) => work.filter((item) => placeOf(item.org, item.location) === name).length + education.filter((item) => placeOf(item.institution) === name).length;
  const pickPlace = (name: string) => setChosen((now) => now === name ? null : name);

  return <>
    <div className="split">
      <div className="split-list">
        {experienceGroups.map((group) => (
          <section key={group.id} id={group.id} className="mb-9">
            <h2 className="group-title">{group.title}</h2>
            <ol className="rows">{group.items.map((item) => (
              <RoleRow key={roleId(item)} item={item} open={role === roleId(item)}
                dim={chosen !== null && placeOf(item.org, item.location) !== chosen}
                onToggle={() => { setChosen(null); setRole(role === roleId(item) ? NONE : roleId(item)); }} />
            ))}</ol>
          </section>
        ))}
      </div>
      <aside className="split-stage" aria-label={ui.places}>
        <StageSlot view={{ kind: "globe", active, onPick: pickPlace }} className={lite ? "w-full" : "aspect-square w-full"} fallback={<PlaceMap active={active} />} />
        <div role="group" aria-label={ui.places} className="chips justify-center">
          {workPlaces.map((place) => (
            <button key={place.name} type="button" className="chip" aria-pressed={active === place.name} onClick={() => pickPlace(place.name)}>{place.name} <span className="seg-count">{countAt(place.name)}</span></button>
          ))}
        </div>
        {!lite && <p className="stage-hint">{ui.globeHint}</p>}
      </aside>
    </div>
    <section id="education" className="band">
      <h2 className="group-title">{ui.education}</h2>
      <ol className="grid gap-x-10 gap-y-8 md:grid-cols-3">{education.map((item) => (
        <li key={item.institution} data-dim={chosen !== null && placeOf(item.institution) !== chosen || undefined} className="fade-dim">
          <OrgLogo name={item.institution} src={item.logo} />
          <h3 className="row-title mt-3">{item.institution}</h3>
          <p className="mt-1">{item.degree}</p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">{item.dates}</p>
          {item.detail && <p className="mt-2 text-[15px] text-supporting">{item.detail}</p>}
          {item.activities && <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground"><span className="sr-only">{ui.activities}: </span>{item.activities.join(", ")}</p>}
        </li>
      ))}</ol>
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
