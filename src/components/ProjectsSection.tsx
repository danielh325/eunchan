import { useState, useRef } from "react";
import { ExternalLink, ChevronDown } from "lucide-react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import project3dcure from "@/assets/project-3dcure.jpg";
import projectStanford from "@/assets/project-stanford.png";
import projectWolfram from "@/assets/project-wolfram.png";
import projectSpringmass from "@/assets/project-springmass.jpg";
import projectEataway from "@/assets/project-eataway.jpg";
import projectYes from "@/assets/project-yes.jpg";
import projectClimate from "@/assets/project-climate.jpg";
import projectAi from "@/assets/project-ai.jpg";
import projectTra from "@/assets/project-tra.jpg";

const projects = [
  {
    title: "3D CURE",
    tag: "Social Impact",
    description: "Designing and manufacturing 3D-printed prosthetics, braces, and surgical tools for patients and refugees across Ethiopia. Partnered with 5 hospitals and 2 medical companies.",
    image: project3dcure,
    link: "https://3d-cure.vercel.app/",
    featured: true,
  },
  {
    title: "BiRAT Research — Stanford SCi3",
    tag: "Research",
    description: "Developing DICOM compression programs and server backup pipelines. Research segmentation of CT/PET images using Computer Vision and Imalytics.",
    image: projectStanford,
    link: "https://med.stanford.edu/sci3.html",
    featured: true,
  },
  {
    title: "Prosthetic Hand Kinematics",
    tag: "Wolfram",
    description: "Modeled wrist-driven kinematics and performed force-closure grasp analysis for prosthetic hands using Wolfram Language. Published on Wolfram Community.",
    image: projectWolfram,
    link: "https://community.wolfram.com/groups/-/m/t/3503134",
    featured: true,
  },
  {
    title: "Spring-Mass Running Model",
    tag: "Computational",
    description: "Extended a classical spring-mass model into a two-segment hip-knee system, deriving phase-based motion equations.",
    image: projectSpringmass,
    featured: true,
  },
  {
    title: "EatAway",
    tag: "Startup",
    description: "Entrepreneur in residence at Yale Entrepreneurial Society (YES) Fellowship '26 — building an AI-driven food platform.",
    image: projectEataway,
    featured: true,
  },
  {
    title: "Climate Leaders Fellowship",
    tag: "Stanford",
    description: "Selected for Stanford's Deliberative Democracy Lab fellowship focused on climate policy and data-driven approaches.",
    image: projectClimate,
    featured: false,
  },
  {
    title: "NX3 AI Research Portfolio",
    tag: "AI / ML",
    description: "Selected as 1 of 50 globally for the NX3 AI Fellowship. Developed 8 AI projects spanning CV, NLP, and RL.",
    image: projectAi,
    featured: false,
  },
  {
    title: "Teen Research Association Platform",
    tag: "Education",
    description: "Built and scaled a research mentoring platform reaching 500+ students. Oversaw 20+ published student papers.",
    image: projectTra,
    featured: false,
  },
  {
    title: "Yale Entrepreneurial Society",
    tag: "Fellowship",
    description: "High School Fellow at YES — working on venture development, startup strategy, and entrepreneurial leadership.",
    image: projectYes,
    featured: false,
  },
];

const ProjectCard = ({ p, index, isHero = false }: { p: typeof projects[0]; index: number; isHero?: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative rounded-2xl overflow-hidden border border-border/50 bg-card hover:border-primary/20 transition-all duration-500 ${
        isHero ? "md:col-span-2" : ""
      }`}
    >
      {p.image && (
        <div className={`${isHero ? "h-56 md:h-80" : "h-52"} overflow-hidden relative`}>
          <img
            src={p.image}
            alt={p.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
          {p.link && (
            <motion.a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full glass border border-border/50 flex items-center justify-center text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <ExternalLink size={14} />
            </motion.a>
          )}
        </div>
      )}
      <div className="p-6 relative">
        <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{p.tag}</span>
        <h3 className="text-xl font-display text-foreground mt-2 mb-3 group-hover:text-primary transition-colors">{p.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const [expanded, setExpanded] = useState(false);
  const featuredProjects = projects.filter((p) => p.featured);
  const moreProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-semibold text-primary tracking-[0.3em] uppercase">03</span>
            <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display text-foreground mb-16">
            Proj<span className="text-gradient italic">ects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={i} p={p} index={i} isHero={i === 0} />
          ))}
        </div>

        {moreProjects.length > 0 && (
          <>
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="overflow-hidden mt-6"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    {moreProjects.map((p, i) => (
                      <ProjectCard key={`more-${i}`} p={p} index={i} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={() => setExpanded(!expanded)}
              whileHover={{ x: 5 }}
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-foreground transition-colors"
            >
              {expanded ? "Show less" : `Show ${moreProjects.length} more`}
              <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
                <ChevronDown size={16} />
              </motion.span>
            </motion.button>
          </>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
