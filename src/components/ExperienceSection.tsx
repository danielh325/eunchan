import { useState, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useInView, AnimatePresence } from "framer-motion";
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

const ExperienceCard = ({ exp, index }: { exp: typeof experiences[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative pl-8 pb-10 border-l border-border/50 last:pb-0 hover:border-l-primary/50 transition-colors"
    >
      <div className={`absolute left-0 top-2 w-2.5 h-2.5 rounded-full -translate-x-[5.5px] transition-colors ${
        exp.highlight ? "bg-primary" : "bg-muted-foreground/30 group-hover:bg-primary/50"
      }`} />

      <div className="flex items-start gap-4">
        {exp.logo && (
          <div className="w-12 h-12 rounded-xl bg-secondary border border-border/50 flex items-center justify-center overflow-hidden shrink-0 p-1.5 group-hover:border-primary/20 transition-colors">
            <img src={exp.logo} alt={exp.org} className="w-full h-full object-contain" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
            <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">{exp.org}</h3>
            <span className="text-xs text-muted-foreground/60 shrink-0 font-mono">{exp.period}</span>
          </div>
          <p className="text-sm text-primary/80 font-medium mb-1">{exp.role}</p>
          {exp.location && <p className="text-xs text-muted-foreground mb-1">📍 {exp.location}</p>}
          {exp.desc && <p className="text-sm text-muted-foreground leading-relaxed">{exp.desc}</p>}
        </div>
      </div>
    </motion.div>
  );
};

const ExperienceSection = () => {
  const [expanded, setExpanded] = useState(false);
  const featured = experiences.filter((e) => e.featured);
  const rest = experiences.filter((e) => !e.featured);
  const ref = useRef(null);

  return (
    <section id="experience" className="py-32 relative noise">
      <div className="absolute inset-0 bg-secondary/30" />
      <div className="max-w-6xl mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-semibold text-primary tracking-[0.3em] uppercase">02</span>
            <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display text-foreground mb-16">
            Experi<span className="text-gradient italic">ence</span>
          </h2>
        </motion.div>

        <div className="space-y-0">
          {featured.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} index={i} />
          ))}

          <AnimatePresence>
            {expanded && rest.map((exp, i) => (
              <ExperienceCard key={`rest-${i}`} exp={exp} index={i} />
            ))}
          </AnimatePresence>
        </div>

        {rest.length > 0 && (
          <motion.button
            onClick={() => setExpanded(!expanded)}
            whileHover={{ x: 5 }}
            className="mt-8 ml-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-foreground transition-colors"
          >
            {expanded ? "Show less" : `Show ${rest.length} more`}
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown size={16} />
            </motion.span>
          </motion.button>
        )}
      </div>
    </section>
  );
};

export default ExperienceSection;
