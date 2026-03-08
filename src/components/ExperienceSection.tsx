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
    role: "Founder & 3D CAD Designer / Prosthetist",
    period: "Mar 2024 – Present",
    desc: "Founded and established 3D CURE. Designed 70+ prosthetics/braces/casts/medical & surgical devices. Executed MOUs with 5 hospitals & 2 med-tech firms. Developed colostomy devices, stethoscopes, tongue depressors, mesh-lattice orthopedic implants, and socket molds. AwardX 2025 3rd place in East Africa; partnered with NGO Dumari to raise $2,000+.",
    highlight: true,
    logo: cureLogo,
    featured: true,
  },
  {
    org: "Stanford SCi3",
    role: "Research Assistant — CT/PET Segmentation, BiRAT Project",
    period: "May 2025 – Present",
    desc: "Research segmentation of CT/PET images using Computer Vision and Imalytics under Prof. Frezghi Habte. 3D-designing novel mice beds for MRI scans. Programming DICOM decompression pipelines for the BiRAT project. Best Presentation awardee at the Medical Imaging Techniques symposium (250 attendees).",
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
    desc: "Admitted to intensive 3-week program (<8% acceptance). Conducted graduate-level research on robotic/prosthetic hand manipulation. Produced full-closure grasp-map analysis with friction-cone and minimum-wrench validation. Built forward and inverse kinematics models in Wolfram Language.",
    logo: wolframLogo,
    featured: true,
  },
  {
    org: "GM3D Tech Institute / MCM Hospital",
    role: "Bioengineer Technician / Intern",
    period: "Nov 2023 – Present",
    desc: "Designed 10+ 3D-printed prosthetics at Myung Sung Christian Medical Center. Collaborated with doctors and prosthetists on functional/aesthetic requirements. Conducted testing and quality checks. Developed proficiency in 3D scanning/CAD software.",
    featured: true,
  },
  {
    org: "Universal Limbs",
    role: "3D CAD Designer / Prosthetist",
    period: "Feb 2025 – Present",
    location: "Vancouver, Canada (Remote)",
    desc: "Designed modular, parametric prosthetics in SolidWorks/Fusion 360, reducing fabrication time by 30%. Engineered novel 3D-printable elastomer and PLA composite materials, cutting per-unit cost by 20%. Led cross-functional engineering team on open-source models from e-NABLE.",
    featured: true,
  },
  {
    org: "Developers Ethiopia Inc.",
    role: "Co-President / Co-Founder, Lead Software Engineer",
    period: "Aug 2023 – Present",
    desc: "Collaborating with Camara Education to develop AI-integrated smart textbooks (Ollama 3:2) impacting 200+ schools and 6,000+ students. Built website software for schools, hospitals, and NGOs. Taught 30 students programming (HTML, Python, Java).",
    featured: true,
  },
  {
    org: "Teen Research Association",
    role: "COO/CTO & Co-founder",
    period: "Feb 2024 – Present",
    desc: "Guided 25 high school researchers from 250+ applicants. Established community of 300+ student researchers. Working with CHS Advisory and Addis Ababa University for mentorship and publication. Hosted 10+ workshops.",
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
    org: "CHi — Corner for Healthcare Innovation Lab",
    role: "Student Researcher",
    period: "Mar 2024 – Present",
    desc: "Conducted research on utilizing 3D-printing for medical equipment and academic simulations. Produced anatomical and surgical models: vertebral/spinal components, oral-maxillofacial models, and femoral/orthopedic fixation guides.",
  },
  {
    org: "Future Impact Initiative (NX3)",
    role: "ML/AI Researcher",
    period: "Jun – Sep 2025",
    desc: "Selected as 1 of 50 globally for the Nexus AI Fellowship. Developed 8 AI projects spanning CV, NLP, and RL. Co-authored research.",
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
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16">
            Experi<span className="text-gradient">ence</span>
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
