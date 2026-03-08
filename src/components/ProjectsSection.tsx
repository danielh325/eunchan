import { ExternalLink } from "lucide-react";
import projectStanford from "@/assets/project-stanford.jpg";
import projectWolfram from "@/assets/project-wolfram.jpg";
import projectSpringmass from "@/assets/project-springmass.jpg";
import projectEataway from "@/assets/project-eataway.jpg";

const projects = [
  {
    title: "3D CURE",
    tag: "Social Impact",
    description:
      "Designing and manufacturing 3D-printed prosthetics, braces, and surgical tools for patients and refugees across Ethiopia. Partnered with 5 hospitals and 2 medical companies.",
    image: "https://www.dumari.nl/news/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-25-at-15.00.26.jpeg",
    link: "https://3d-cure.vercel.app/",
  },
  {
    title: "BiRAT Research — Stanford SCi3",
    tag: "Research",
    description:
      "Developing DICOM compression programs and server backup pipelines. Research segmentation of CT/PET images using Computer Vision and Imalytics.",
    image: projectStanford,
    link: "https://med.stanford.edu/sci3.html",
  },
  {
    title: "Prosthetic Hand Kinematics",
    tag: "Wolfram",
    description:
      "Modeled wrist-driven kinematics and performed force-closure grasp analysis for prosthetic hands designed for underserved communities, using Wolfram Language.",
    image: projectWolfram,
    link: "https://community.wolfram.com/groups/-/m/t/3503134",
  },
  {
    title: "Spring-Mass Running Model",
    tag: "Computational",
    description:
      "Extended a classical spring-mass model into a two-segment hip-knee system, deriving phase-based motion equations and modeling a full apex-to-apex step cycle.",
    image: projectSpringmass,
  },
  {
    title: "EatAway",
    tag: "Startup",
    description:
      "Entrepreneur in residence at YFS'26 — building an AI-driven food platform.",
    image: projectEataway,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-display text-foreground mb-12">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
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
      </div>
    </section>
  );
};

export default ProjectsSection;
