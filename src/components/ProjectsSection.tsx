import { useState } from "react";
import { ExternalLink, ChevronDown } from "lucide-react";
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
    description:
      "Designing and manufacturing 3D-printed prosthetics, braces, and surgical tools for patients and refugees across Ethiopia. Partnered with 5 hospitals and 2 medical companies. Featured in Dumari News for a fundraising 5K run in Amsterdam.",
    image: "https://www.dumari.nl/news/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-25-at-15.00.26.jpeg",
    link: "https://3d-cure.vercel.app/",
    featured: true,
  },
  {
    title: "BiRAT Research — Stanford SCi3",
    tag: "Research",
    description:
      "Developing DICOM compression programs and server backup pipelines. Research segmentation of CT/PET images using Computer Vision and Imalytics. Designing 3D mouse beds for imaging.",
    image: projectStanford,
    link: "https://med.stanford.edu/sci3.html",
    featured: true,
  },
  {
    title: "Prosthetic Hand Kinematics",
    tag: "Wolfram",
    description:
      "Modeled wrist-driven kinematics and performed force-closure grasp analysis for prosthetic hands designed for underserved communities, using Wolfram Language. Published on Wolfram Community.",
    image: projectWolfram,
    link: "https://community.wolfram.com/groups/-/m/t/3503134",
    featured: true,
  },
  {
    title: "Spring-Mass Running Model",
    tag: "Computational",
    description:
      "Extended a classical spring-mass model into a two-segment hip-knee system, deriving phase-based motion equations and modeling a full apex-to-apex step cycle.",
    image: projectSpringmass,
    featured: true,
  },
  {
    title: "EatAway",
    tag: "Startup",
    description:
      "Entrepreneur in residence at Yale Entrepreneurial Society (YES) Fellowship '26 — building an AI-driven food platform to reduce food waste and connect communities.",
    image: projectEataway,
    featured: true,
  },
  // --- Additional projects ---
  {
    title: "Climate Leaders Fellowship",
    tag: "Stanford",
    description:
      "Selected for Stanford's Deliberative Democracy Lab fellowship focused on climate policy. Working on data-driven approaches to climate decision-making and public deliberation.",
    image: projectClimate,
    featured: false,
  },
  {
    title: "NX3 AI Research Portfolio",
    tag: "AI / ML",
    description:
      "Selected as 1 of 50 globally for the Future Impact Initiative (NX3) Nexus AI Fellowship. Developed 8 AI projects spanning computer vision, NLP, and reinforcement learning. Co-authored research papers.",
    image: projectAi,
    link: undefined,
    featured: false,
  },
  {
    title: "Teen Research Association Platform",
    tag: "Education",
    description:
      "Built and scaled a research mentoring platform reaching 500+ students. As COO, oversaw 20+ published student papers and taught 40 students research methodology and academic writing.",
    image: projectTra,
    featured: false,
  },
  {
    title: "Yale Entrepreneurial Society",
    tag: "Fellowship",
    description:
      "High School Fellow at YES — working on venture development, startup strategy, and entrepreneurial leadership alongside Yale's entrepreneurship ecosystem.",
    image: projectYes,
    featured: false,
  },
];

const ProjectsSection = () => {
  const [expanded, setExpanded] = useState(false);
  const featuredProjects = projects.filter((p) => p.featured);
  const moreProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-display text-foreground mb-12">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {featuredProjects.map((p, i) => (
            <div
              key={i}
              className={`group rounded-xl overflow-hidden border border-border bg-card hover:shadow-lg transition-shadow ${
                i === 0 ? "md:col-span-2" : ""
              }`}
            >
              {p.image && (
                <div className={`${i === 0 ? "h-56 md:h-72" : "h-48"} overflow-hidden`}>
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-6">
                <span className="text-xs font-medium text-accent uppercase tracking-wider">{p.tag}</span>
                <h3 className="text-xl font-display text-foreground mt-1 mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{p.description}</p>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                  >
                    View Project <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {moreProjects.length > 0 && (
          <>
            <div
              className={`overflow-hidden transition-all duration-500 mt-6 ${
                expanded ? "max-h-[4000px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="grid md:grid-cols-2 gap-6">
                {moreProjects.map((p, i) => (
                  <div
                    key={`more-${i}`}
                    className="group rounded-xl overflow-hidden border border-border bg-card hover:shadow-lg transition-shadow"
                  >
                    {p.image && (
                      <div className="h-48 overflow-hidden">
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <span className="text-xs font-medium text-accent uppercase tracking-wider">{p.tag}</span>
                      <h3 className="text-xl font-display text-foreground mt-1 mb-2">{p.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{p.description}</p>
                      {p.link && (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                        >
                          View Project <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline transition-colors"
            >
              {expanded ? "Show less" : `Show ${moreProjects.length} more projects`}
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
