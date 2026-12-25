import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import StageSlot from "@/components/stage/StageSlot";
import { experienceGroups, ui } from "@/data/content";
import { monthAt, roleAt, roles, years, type Role } from "@/data/timeline";
import OrgLogo from "./OrgLogo";
import { useLite } from "./lite";
import { useFilter } from "./useFilter";

const roleIds = roles.map((role) => role.id);
const OPENING_ROLE = "3d-cure-founder-bioengineer";
const STEPS = 400; // slider positions from the first role to today
export const useRole = () => useFilter("role", roleIds, OPENING_ROLE);
const nameOf = ({ item }: Role) => item.short ?? item.org;

/** The same timeline as flat bars, used when WebGL is off. */
function FlatTimeline({ selected, time }: { selected: Role; time: number }) {
  const column = 360 / roles.length;
  return (
    <svg viewBox="-44 -6 410 312" className="h-full w-full" aria-hidden>
      {years.map(({ year, at }) => <g key={year} className="text-muted-foreground"><path d={`M0 ${300 - at * 300}H360`} stroke="currentColor" opacity="0.4" /><text x="-8" y={304 - at * 300} fontSize="13" textAnchor="end" fill="currentColor">{year}</text></g>)}
      {roles.map((role, i) => role.from <= time && (
        <rect key={role.id} data-group={role.group} className="career-bar" x={i * column + 3} width={column - 6} rx="5" y={300 - Math.min(time, role.to) * 300} height={Math.max(6, (Math.min(time, role.to) - role.from) * 300)} opacity={role === selected ? 1 : 0.4} />
      ))}
    </svg>
  );
}

function RoleStory({ role }: { role: Role }) {
  const { item, current } = role;
  const bullets = item.bullets.filter((bullet) => bullet.trim() !== item.impact?.trim());
  const meta = [item.location, item.employment, item.pi ? `${ui.pi} ${item.pi}` : undefined].filter(Boolean);
  return (
    <article key={role.id} className="career-story" data-group={role.group} aria-live="polite">
      <div className="career-logo"><OrgLogo name="" src={item.logo} /></div>
      <h2 className="career-org">{item.org}</h2>
      <p className="career-role">{item.role}</p>
      <p className="career-when"><span className={current ? "career-current" : undefined}>{item.dates}</span>{meta.length > 0 && <> · {meta.join(" · ")}</>}</p>
      {item.impact && <p className="career-impact">{item.impact}</p>}
      {bullets.length > 0 && <ul className="career-more">{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
    </article>
  );
}

/** All of the experience as one printed object. Pick a strip, a name, or a moment in time. */
export default function CareerPrint() {
  const { lite, motionEnabled } = useLite();
  const [roleId, setRole] = useRole();
  const [time, setTime] = useState(1);
  const story = useRef<HTMLDivElement>(null);
  const selected = roles.find((role) => role.id === roleId) ?? roles[0];
  const month = time === 1 ? ui.now : monthAt(time);

  function pick(id: string) { setTime(1); setRole(id); }
  const step = (by: number) => pick(roles[(roles.indexOf(selected) + by + roles.length) % roles.length].id);
  // On a phone the story sits above the names, so a tap there brings it back into view.
  function pickName(id: string) { pick(id); story.current?.scrollIntoView({ block: "nearest", behavior: motionEnabled ? "smooth" : "auto" }); }
  function scrub(at: number) {
    setTime(at);
    const next = roleAt(at, selected);
    if (next !== selected) setRole(next.id);
  }

  return (
    <section id="experience" aria-label={ui.experience} className="career">
      <div ref={story} className="career-left">
        <RoleStory role={selected} />
        <div className="stepper career-steps">
          <button type="button" className="icon-link" aria-label={ui.previousRole} onClick={() => step(-1)}><ChevronLeft aria-hidden size={22} /></button>
          <span>{roles.indexOf(selected) + 1} / {roles.length}</span>
          <button type="button" className="icon-link" aria-label={ui.nextRole} onClick={() => step(1)}><ChevronRight aria-hidden size={22} /></button>
        </div>
      </div>
      <div className="career-stage">
        <StageSlot className="career-object" view={{ kind: "career", selected: selected.id, time, onPick: pick }} fallback={<FlatTimeline selected={selected} time={time} />} />
        <label className="career-time">
          <span className="career-month">{month}</span>
          <input type="range" className="slider" min={0} max={STEPS} value={Math.round(time * STEPS)} aria-label={ui.timeline} aria-valuetext={month} onChange={(event) => scrub(Number(event.target.value) / STEPS)} />
        </label>
        <p className="stage-hint text-center">{ui.timeline}{!lite && `. ${ui.careerHint}`}</p>
      </div>
      <div className="career-index">{experienceGroups.map((group) => (
        <section key={group.id} id={group.id} data-group={group.id}>
          <h2 className="career-group">{group.title}</h2>
          <ul>{roles.filter((role) => role.group === group.id).reverse().map((role) => (
            <li key={role.id}><button type="button" aria-pressed={role === selected} data-later={role.from > time || role.to < time || undefined} onClick={() => pickName(role.id)}>{nameOf(role)}</button></li>
          ))}</ul>
        </section>
      ))}</div>
    </section>
  );
}
