const experiences = [
  {
    org: "Yee Collins Research Group (YCRG)",
    role: "Machine Learning Researcher",
    period: "Mar 2026 – Present",
  },
  {
    org: "Armauer Hansen Research Institute",
    role: "Visiting Assistant Researcher",
    period: "Feb 2026 – Present",
    location: "Addis Ababa, Ethiopia",
  },
  {
    org: "Stanford Deliberative Democracy Lab",
    role: "Climate Leaders Fellowship",
    period: "Feb 2026 – Present",
  },
  {
    org: "Stanford SCi3",
    role: "Researcher — CT/PET Segmentation, BiRAT Project",
    period: "Aug 2025 – Present",
    desc: "Research segmentation of CT/PET images using Computer Vision, develop 3D mouse beds, and contribute to DICOM compression & server backup pipelines.",
  },
  {
    org: "Stanford School of Medicine",
    role: "Fellowship — Molecular Imaging Techniques",
    period: "Jun – Aug 2025",
    desc: "Completed mini-fellowship with Stanford faculty. Delivered symposium on AI-driven medical imaging.",
  },
  {
    org: "3D CURE",
    role: "Founder & President",
    period: "Feb 2024 – Present",
    desc: "Designed 150+ 3D-printed prosthetics/medical devices for patients & refugees. Partnered with 5 hospitals and 2 medical companies.",
    highlight: true,
  },
  {
    org: "Teen Research Association",
    role: "COO & Research Mentor",
    period: "Aug 2023 – Present",
    desc: "Taught 40 students research methods. Oversaw 20+ published papers. Built platform reaching 500+ students.",
  },
  {
    org: "Wolfram Summer Research Program",
    role: "Research Fellow",
    period: "Jun – Jul 2025",
    desc: "Selected for intensive 3-week program (<10%). Developed prosthetic hand kinematics study under Dr. Stephen Wolfram's mentorship.",
  },
  {
    org: "Future Impact Initiative (NX3)",
    role: "ML/AI Researcher",
    period: "Jun – Sep 2025",
    desc: "Selected as 1 of 50 globally for the Nexus AI Fellowship. Developed 8 AI projects and co-authored research.",
  },
  {
    org: "The Knowledge Society (TKS)",
    role: "Student Scholar",
    period: "Sep 2025 – Present",
  },
  {
    org: "Wolfram",
    role: "Student Ambassador",
    period: "Aug 2025 – Present",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-secondary/40">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-display text-foreground mb-12">Experience</h2>
        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`relative pl-8 pb-10 border-l-2 ${
                exp.highlight ? "border-accent" : "border-border"
              } last:pb-0`}
            >
              <div
                className={`absolute left-0 top-1 w-3 h-3 rounded-full -translate-x-[7px] ${
                  exp.highlight ? "bg-accent" : "bg-muted-foreground/40"
                }`}
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h3 className="text-base font-semibold text-foreground">{exp.org}</h3>
                <span className="text-xs text-muted-foreground shrink-0">{exp.period}</span>
              </div>
              <p className="text-sm text-accent font-medium mb-1">{exp.role}</p>
              {exp.location && <p className="text-xs text-muted-foreground mb-1">{exp.location}</p>}
              {exp.desc && <p className="text-sm text-muted-foreground leading-relaxed">{exp.desc}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
