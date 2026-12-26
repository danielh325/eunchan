import { useRef } from "react";
import { Plus } from "lucide-react";
import StageSlot from "@/components/stage/StageSlot";
import { experienceGroups, ui } from "@/data/content";
import { roles, years, type Role } from "@/data/timeline";
import OrgLogo from "./OrgLogo";
import { useLite } from "./lite";
import { useFilter } from "./useFilter";

const roleIds = roles.map((role) => role.id);
const OPENING_ROLE = "3d-cure-founder-bioengineer";
// What I started comes first; the rest keep the order they are written in.
const groups = [...experienceGroups].sort((a, b) => Number(b.id === "leadership") - Number(a.id === "leadership"))
  .map((group) => ({ ...group, roles: group.items.map((item) => roles.find((role) => role.item === item)!) }));

/** The same timeline as flat bars, used when WebGL is off. */
function FlatTimeline({ selected }: { selected: Role }) {
  const column = 360 / roles.length;
  return (
    <svg viewBox="-44 -6 410 312" className="h-full w-full" aria-hidden>
      {years.map(({ year, at }) => <g key={year} className="text-muted-foreground"><path d={`M0 ${300 - at * 300}H360`} stroke="currentColor" opacity="0.4" /><text x="-8" y={304 - at * 300} fontSize="13" textAnchor="end" fill="currentColor">{year}</text></g>)}
      {roles.map((role, i) => (
        <rect key={role.id} data-group={role.group} className="career-bar" x={i * column + 3} width={column - 6} rx="5" y={300 - role.to * 300} height={Math.max(6, (role.to - role.from) * 300)} opacity={role === selected ? 1 : 0.4} />
      ))}
    </svg>
  );
}

function RoleStory({ role: { item } }: { role: Role }) {
  const bullets = item.bullets.filter((bullet) => bullet.trim() !== item.impact?.trim());
  const meta = [item.short ? item.org : undefined, item.location, item.employment, item.pi ? `${ui.pi} ${item.pi}` : undefined].filter(Boolean);
  return (
    <div className="career-story">
      <OrgLogo name="" src={item.logo} />
      <div>
        <p className="career-role">{item.role}</p>
        {meta.length > 0 && <p className="meta">{meta.join(" · ")}</p>}
        {item.impact && <p className="career-impact">{item.impact}</p>}
        {bullets.length > 0 && <ul className="career-more">{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
      </div>
    </div>
  );
}

/** One list of names and one printed object. A name opens its story in place and turns its strip to the front. */
export default function CareerPrint() {
  const { lite, motionEnabled } = useLite();
  const [roleId, setRole] = useFilter("role", roleIds, OPENING_ROLE);
  const list = useRef<HTMLDivElement>(null);
  const selected = roles.find((role) => role.id === roleId) ?? roles[0];

  function pickStrip(id: string) {
    setRole(id);
    requestAnimationFrame(() => list.current?.querySelector(`[data-role="${id}"]`)?.scrollIntoView({ block: "nearest", behavior: motionEnabled ? "smooth" : "auto" }));
  }

  return (
    <section id="experience" aria-label={ui.experience} className="career">
      <div ref={list} className="career-list">{groups.map((group) => (
        <section key={group.id} id={group.id} data-group={group.id}>
          <h2 className="group-label">{group.title}</h2>
          <ul>{group.roles.map((role) => {
            const open = role === selected;
            return (
              <li key={role.id} data-role={role.id} data-open={open || undefined}>
                <h3><button type="button" className="career-row" aria-expanded={open} aria-disabled={open || undefined} onClick={() => setRole(role.id)}>
                  <span className="career-name">{role.item.short ?? role.item.org}</span>
                  <span className="meta">{role.item.dates}</span>
                  <Plus aria-hidden size={18} />
                </button></h3>
                <div className="row-body"><div><RoleStory role={role} /></div></div>
              </li>
            );
          })}</ul>
        </section>
      ))}</div>
      <div className="career-stage">
        <StageSlot className="career-object" view={{ kind: "career", selected: selected.id, onPick: pickStrip }} fallback={<FlatTimeline selected={selected} />} />
        {!lite && <p className="stage-hint text-center">{ui.careerHint}</p>}
      </div>
    </section>
  );
}
