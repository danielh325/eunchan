import { useState } from "react";
import StageSlot from "@/components/stage/StageSlot";
import { education, skills, ui } from "@/data/content";
import CareerPrint from "./CareerPrint";
import OrgLogo from "./OrgLogo";
import { useLite } from "./lite";

const words = skills.flatMap((group) => group.items.map((label) => ({ label, group: group.group })));
export default function WorkSections() {
  const { lite } = useLite();
  const [skill, setSkill] = useState<string | null>(null);
  const pickSkill = (group: string) => setSkill((now) => now === group ? null : group);

  return <>
    <CareerPrint />
    <section id="education" className="section">
      <h2 className="section-title">{ui.education}</h2>
      <ol className="quarters">{education.map((item, index) => (
        <li key={item.institution} className={index === 0 ? "half" : undefined}>
          <OrgLogo name={item.institution} src={item.logo} />
          <h3 className="row-title mt-3">{item.institution}</h3>
          <p className="mt-1">{item.degree}</p>
          <p className="meta mt-1">{item.dates}</p>
          {item.detail && <p className="mt-2 text-[15px] text-supporting">{item.detail}</p>}
          {item.activities && <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground"><span className="sr-only">{ui.activities}: </span>{item.activities.join(", ")}</p>}
        </li>
      ))}</ol>
    </section>
    <section id="skills" className="section">
      <h2 className="section-title">{ui.toolkit}</h2>
      <div className={lite ? "" : "toolkit"}>
        {!lite && <div><StageSlot view={{ kind: "words", words, active: skill, onPick: pickSkill }} className="toolkit-words" /><p className="stage-hint text-center">{ui.wordsHint}</p></div>}
        <dl className={`grid content-center gap-x-[--gutter] gap-y-6 sm:grid-cols-2 ${lite ? "md:grid-cols-3" : ""}`}>{skills.map((group) => (
          <div key={group.group} className="fade-dim" data-dim={skill !== null && skill !== group.group || undefined}>
            <dt className="row-title">{lite ? group.group : <button type="button" className="toolkit-group" aria-pressed={skill === group.group} onClick={() => pickSkill(group.group)}>{group.group}</button>}</dt>
            <dd className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{group.items.join(", ")}</dd>
          </div>
        ))}</dl>
      </div>
    </section>
  </>;
}
