import { ArrowUpRight, Github, GraduationCap, Hand, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { hero, site, socialLinks, ui } from "@/data/content";
import { STACKED } from "./framing";
import { useLite } from "./lite";

const icons = { github: Github, linkedin: Linkedin, scholar: GraduationCap, email: Mail };
type Props = { gripped: boolean; onGrip: () => void };
const picture = `${import.meta.env.BASE_URL}hero-hand`;
const priority = { fetchpriority: "high" }; // lower case: React 18 does not know this attribute

/** A still of the 3D hand, in the same place, for the moments before the 3D can draw. The browser picks one file. */
const HandPicture = () => (
  <picture>
    {(["avif", "webp"] as const).map((type) => <source key={`stacked-${type}`} media={STACKED} type={`image/${type}`} srcSet={`${picture}-stacked.${type}`} />)}
    <source type="image/avif" srcSet={`${picture}-wide.avif`} />
    <img src={`${picture}-wide.webp`} alt="" decoding="sync" className="hero-poster" {...priority} />
  </picture>
);

/** The name sits behind the canvas, so the printed hand passes in front of the letters. */
export default function Hero({ gripped, onGrip }: Props) {
  const { lite } = useLite();
  return (
    <div className="hero">
      <HandPicture />
      <h1 id="ch-noise" className="hero-title" translate="no">{site.name.replace(" ", "\n")}</h1>
      <div className="hero-copy">
        <p className="hero-line">{site.positioning}</p>
        <p className="mt-3 max-w-[44ch] text-muted-foreground">{hero.kicker}</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-3" data-hero-actions>
            {hero.actions.map((action) => action.primary
              ? <Link key={action.label} to={action.href} className="action action-primary">{action.label}<ArrowUpRight aria-hidden size={18} /></Link>
              : <a key={action.label} href={action.href} target="_blank" rel="noopener noreferrer" className="action">{action.label}</a>)}
          </div>
          <ul className="flex items-center">{socialLinks.map((social) => {
            const Icon = icons[social.icon];
            return <li key={social.icon}><a href={social.href} title={social.label} aria-label={social.label} target={social.icon === "email" ? undefined : "_blank"} rel="noopener noreferrer" className="icon-link"><Icon size={20} aria-hidden /></a></li>;
          })}</ul>
        </div>
      </div>
      {!lite && <div className="hero-grip">
        <button type="button" className="chip" aria-pressed={gripped} onClick={onGrip}><Hand aria-hidden size={16} />{gripped ? ui.handOpen : ui.handClose}</button>
        <span className="stage-hint">{ui.handHint}</span>
      </div>}
    </div>
  );
}
