import { Github, Linkedin, GraduationCap, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { hero, site, socialLinks } from "@/data/content";

const icons = { github: Github, linkedin: Linkedin, scholar: GraduationCap, email: Mail };

export default function Hero() {
  return <div className="hero-scrim flex min-h-[100svh] items-center px-6 pb-24 pt-56 md:px-12 md:pt-48 lg:px-20">
    <div className="relative w-full max-w-2xl">
      <p className="max-w-lg font-mono text-sm uppercase tracking-[0.12em] text-kicker">{hero.kicker}</p>
      <h1 id="ch-noise" className="mt-5 font-sans text-6xl font-semibold leading-none tracking-[-0.04em] text-heading md:text-8xl">{site.name}</h1>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-supporting md:max-w-xl md:text-xl">{site.positioning}</p>
      <div className="mt-8 flex flex-wrap gap-3" data-hero-actions>
        {hero.actions.map((action) => <Button key={action.label} asChild size="lg" variant={action.primary ? "default" : "outline"} className={action.primary ? "text-base" : "border-cta-border bg-transparent text-base text-foreground hover:bg-elevated"}>
          {action.primary ? <Link to={action.href}>{action.label}</Link> : <a href={action.href} target="_blank" rel="noopener noreferrer">{action.label}</a>}
        </Button>)}
      </div>
      <div className="mt-7 flex items-center gap-5">{socialLinks.map((social) => {
        const Icon = icons[social.icon];
        return <Tooltip key={social.icon}><TooltipTrigger asChild><a href={social.href} target={social.icon === "email" ? undefined : "_blank"} rel="noopener noreferrer" aria-label={social.label} className="inline-flex h-10 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-signal"><Icon size={20} aria-hidden /></a></TooltipTrigger><TooltipContent>{social.label}</TooltipContent></Tooltip>;
      })}</div>
    </div>
  </div>;
}