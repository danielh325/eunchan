import { useState } from "react";
import { ChevronDown } from "lucide-react";
import stanfordLogo from "@/assets/logos/stanford.png";
import wolframLogo from "@/assets/logos/wolfram.svg";
import cureLogo from "@/assets/logos/3dcure.png";
import ahriLogo from "@/assets/logos/ahri.png";
import traLogo from "@/assets/logos/tra.png";
import fiiLogo from "@/assets/logos/fii.png";
import tksLogo from "@/assets/logos/tks.png";
import ycrgLogo from "@/assets/logos/ycrg.png";

const experiences = [
  {
    org: "3D CURE",
    role: "Founder & President",
    period: "Feb 2024 – Present",
    desc: "Designed 150+ 3D-printed prosthetics/medical devices for patients & refugees. Partnered with 5 hospitals and 2 medical companies.",
    highlight: true,
    logo: cureLogo,
    featured: true,
  },
  {
    org: "Stanford SCi3",
    role: "Researcher — CT/PET Segmentation, BiRAT Project",
    period: "Aug 2025 – Present",
    desc: "Research segmentation of CT/PET images using Computer Vision, develop 3D mouse beds, and contribute to DICOM compression & server backup pipelines.",
    logo: stanfordLogo,
    featured: true,
  },
  {
    org: "Yee Collins Research Group (YCRG)",
    role: "Machine Learning Researcher",
    period: "Mar 2026 – Present",
    logo: ycrgLogo,
    featured: true,
  },
  {
    org: "Armauer Hansen Research Institute",
    role: "Visiting Assistant Researcher",
    period: "Feb 2026 – Present",
    location: "Addis Ababa, Ethiopia",
    logo: ahriLogo,
    featured: true,
  },
  {
    org: "Wolfram Summer Research Program",
    role: "Research Fellow",
    period: "Jun – Jul 2025",
    desc: "Selected for intensive 3-week program (<10%). Developed prosthetic hand kinematics study under Dr. Stephen Wolfram's mentorship.",
    logo: wolframLogo,
    featured: true,
  },
  {
    org: "Teen Research Association",
    role: "COO & Research Mentor",
    period: "Aug 2023 – Present",
    desc: "Taught 40 students research methods. Oversaw 20+ published papers. Built platform reaching 500+ students.",
    logo: traLogo,
    featured: true,
  },
  // --- Collapsible ---
  {
    org: "Stanford Deliberative Democracy Lab",
    role: "Climate Leaders Fellowship",
    period: "Feb 2026 – Present",
    logo: stanfordLogo,
  },
  {
    org: "Stanford School of Medicine",
    role: "Fellowship — Molecular Imaging Techniques",
    period: "Jun – Aug 2025",
    desc: "Completed mini-fellowship with Stanford faculty. Delivered symposium on AI-driven medical imaging.",
    logo: stanfordLogo,
  },
  {
    org: "Future Impact Initiative (NX3)",
    role: "ML/AI Researcher",
    period: "Jun – Sep 2025",
    desc: "Selected as 1 of 50 globally for the Nexus AI Fellowship. Developed 8 AI projects and co-authored research.",
    logo: fiiLogo,
  },
  {
    org: "The Knowledge Society (TKS)",
    role: "Student Scholar",
    period: "Sep 2025 – Present",
    logo: tksLogo,
  },
  {
    org: "Wolfram",
    role: "Student Ambassador",
    period: "Aug 2025 – Present",
    logo: wolframLogo,
  },
];

const ExperienceCard = ({ exp }: { exp: typeof experiences[0] }) => (
  <div
    className={`relative pl-8 pb-10 border-l-2 ${
      exp.highlight ? "border-accent" : "border-border"
    } last:pb-0`}
  >
    <div
      className={`absolute left-0 top-1 w-3 h-3 rounded-full -translate-x-[7px] ${
        exp.highlight ? "bg-accent" : "bg-muted-foreground/40"
      }`}
    />
    <div className="flex items-start gap-3">
      {exp.logo && (
        <div className="w-14 h-14 rounded-xl bg-background border border-border flex items-center justify-center overflow-hidden shrink-0 p-1.5">
          <img src={exp.logo} alt={exp.org} className="w-full h-full object-contain" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
          <h3 className="text-base font-semibold text-foreground">{exp.org}</h3>
          <span className="text-xs text-muted-foreground shrink-0">{exp.period}</span>
        </div>
        <p className="text-sm text-accent font-medium mb-1">{exp.role}</p>
        {exp.location && <p className="text-xs text-muted-foreground mb-1">{exp.location}</p>}
        {exp.desc && <p className="text-sm text-muted-foreground leading-relaxed">{exp.desc}</p>}
      </div>
    </div>
  </div>
);

const ExperienceSection = () => {
  const [expanded, setExpanded] = useState(false);
  const featured = experiences.filter((e) => e.featured);
  const rest = experiences.filter((e) => !e.featured);

  return (
    <section id="experience" className="py-24 bg-secondary/40">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-display text-foreground mb-12">Experience</h2>
        <div className="space-y-0">
          {featured.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} />
          ))}

          {rest.length > 0 && (
            <>
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  expanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {rest.map((exp, i) => (
                  <ExperienceCard key={`rest-${i}`} exp={exp} />
                ))}
              </div>

              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-6 ml-8 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline transition-colors"
              >
                {expanded ? "Show less" : `Show ${rest.length} more experiences`}
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
