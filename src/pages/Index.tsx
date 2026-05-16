import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, ArrowUpRight, ExternalLink, ChevronDown, Github } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import profileImg from "@/assets/profile-photo.jpeg";
import stanfordLogo from "@/assets/logos/stanford.png";
import wolframLogo from "@/assets/logos/wolfram.svg";
import cureLogo from "@/assets/logos/3dcure.png";
import ahriLogo from "@/assets/logos/ahri.png";
import traLogo from "@/assets/logos/tra.png";
import fiiLogo from "@/assets/logos/fii.png";
import tksLogo from "@/assets/logos/tks.png";
import ycrgLogo from "@/assets/logos/ycrg.png";
import project3dcure from "@/assets/project-3dcure.jpg";
import projectStanford from "@/assets/project-stanford.png";
import projectWolfram from "@/assets/project-wolfram.png";
import projectSpringmass from "@/assets/project-springmass.jpg";
import projectEataway from "@/assets/project-eataway.jpg";
import GallerySection from "@/components/GallerySection";

const navItems = [
  { label: "ABOUT", href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  { label: "GALLERY", href: "#gallery" },
  { label: "AWARDS", href: "#awards" },
];

const experiences = [
  {
    org: "3D CURE",
    role: "Founder & Prosthetist",
    period: "2024 — PRESENT",
    desc: "70+ prosthetics for patients across Ethiopia. 5 hospital partnerships. AwardX 3rd place in East Africa.",
    logo: cureLogo,
    tags: ["3D Printing", "CAD", "Medical Devices"],
  },
  {
    org: "Stanford SCi3",
    role: "Research Assistant",
    period: "2025 — PRESENT",
    desc: "CT/PET segmentation and DICOM pipelines under Prof. Frezghi Habte.",
    logo: stanfordLogo,
    tags: ["Computer Vision", "DICOM", "Python"],
  },
  {
    org: "Yee Collins Research Group",
    role: "ML Researcher",
    period: "2026 — PRESENT",
    logo: ycrgLogo,
    tags: ["Machine Learning", "Research"],
  },
  {
    org: "AHRI",
    role: "Visiting Researcher",
    period: "2026 — PRESENT",
    logo: ahriLogo,
    tags: ["TB Diagnosis", "AI", "Medical Imaging"],
  },
  {
    org: "Wolfram",
    role: "Research Fellow",
    period: "JUN — JUL 2025",
    desc: "Robotic hand manipulation research. <8% acceptance rate.",
    logo: wolframLogo,
    tags: ["Wolfram Language", "Kinematics"],
  },
  {
    org: "Universal Limbs",
    role: "3D CAD Designer",
    period: "2025 — PRESENT",
    desc: "Modular prosthetics — 30% faster fabrication, 20% lower cost.",
    tags: ["SolidWorks", "Fusion 360"],
  },
  {
    org: "Developers Ethiopia",
    role: "Co-President & Co-Founder",
    period: "2023 — PRESENT",
    desc: "AI-integrated textbooks for 200+ schools and 6,000+ students.",
    tags: ["EdTech", "AI"],
  },
  {
    org: "Teen Research Association",
    role: "COO/CTO & Co-Founder",
    period: "2024 — PRESENT",
    desc: "300+ student researchers. Partnered with Addis Ababa University.",
    logo: traLogo,
    tags: ["Education", "Research"],
  },
];

const featuredProjects = [
  {
    title: "3D CURE",
    description: "3D-printed prosthetics, braces, and surgical tools for patients and refugees across Ethiopia.",
    image: project3dcure,
    link: "https://3d-cure.vercel.app/",
    tags: ["Social Impact", "3D Printing", "Healthcare"],
  },
  {
    title: "BiRAT — Stanford SCi3",
    description: "DICOM compression and CT/PET image segmentation using Computer Vision.",
    image: projectStanford,
    link: "https://med.stanford.edu/sci3.html",
    tags: ["Research", "Computer Vision", "Python"],
  },
  {
    title: "Prosthetic Hand Kinematics",
    description: "Wrist-driven kinematics and force-closure grasp analysis in Wolfram Language.",
    image: projectWolfram,
    link: "https://community.wolfram.com/groups/-/m/t/3503134",
    tags: ["Wolfram", "Computational"],
  },
  {
    title: "Spring-Mass Running Model",
    description: "Two-segment hip-knee system extending classical spring-mass locomotion models.",
    image: projectSpringmass,
    tags: ["Computational", "Biomechanics"],
  },
  {
    title: "EatAway",
    description: "AI-driven food platform. Yale Entrepreneurial Society Fellow '26.",
    image: projectEataway,
    tags: ["Startup", "AI"],
  },
];

const awards = [
  "Stanford SCi3 Fellowship — Best Presentation (2025)",
  "IRIS NextGen Scholar — Top 10 globally (2025)",
  "BeChangeMaker — Top 30 globally (2025)",
  "LaunchX Social Impact — Finalist, Top 10/700+ (2025)",
  "AwardX East Africa — 3rd Place (2024)",
  "ISSEA STEAM — Gold Math, Silver Robotics, MVP (2023–24)",
  "Harvard MUN — Outstanding Delegate, Top 1% (2023)",
  "Teens in AI IWD Techathon — 1st Place (2024)",
];

const Index = () => {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );

    navItems.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background relative">
      {/* Subtle background texture */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(hsl(var(--foreground) / 0.06) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 0%, hsl(var(--primary) / 0.07), transparent 60%), radial-gradient(50% 40% at 90% 10%, hsl(var(--accent) / 0.05), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-screen-xl px-6 md:px-12 lg:px-24 lg:flex lg:justify-between lg:gap-4">
        {/* Left sticky sidebar */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[480px] lg:flex-col lg:justify-start lg:py-16 lg:gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-6">
                <div className="w-28 h-28 rounded-full overflow-hidden ring-2 ring-border mb-8">
                  <img src={profileImg} alt="Eunchan Hwang" className="w-full h-full object-cover object-top" />
                </div>
                <h1 className="text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
                  Eunchan Hwang
                  <span className="block mt-4 text-2xl font-medium text-foreground/80">
                    Researcher · Founder · Bioengineer
                  </span>
                </h1>
                <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground">
                  Building 3D-printed prosthetics for underserved communities. Biomedical AI research at Stanford, AHRI & Wolfram.
                </p>

                {/* Social links */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 flex items-center gap-5"
                >
                  <a
                    href="mailto:eunchanh325@gmail.com"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/eunchan-hwang"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="/Eunchan_Hwang_Resume_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
                  >
                    View Resume
                  </a>
                </motion.div>
              </div>
            </motion.div>

            {/* Navigation */}
            <nav className="hidden lg:block mt-10">
              <ul className="space-y-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`group flex items-center py-2 transition-all duration-300`}
                    >
                      <span
                        className={`mr-4 h-px transition-all duration-300 ${
                          activeSection === item.href.slice(1)
                            ? "w-16 bg-foreground"
                            : "w-8 bg-muted-foreground/30 group-hover:w-16 group-hover:bg-foreground"
                        }`}
                      />
                      <span
                        className={`text-xs font-bold tracking-widest transition-colors duration-300 ${
                          activeSection === item.href.slice(1)
                            ? "text-foreground"
                            : "text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex items-center gap-5"
          >
            <a
              href="mailto:eunchanh325@gmail.com"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/eunchan-hwang"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="/Eunchan_Hwang_Resume_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
            >
              View Resume
            </a>
          </motion.div>
        </header>

        {/* Right scrollable content */}
        <main className="lg:w-1/2 lg:py-24 pt-24 pb-16">
          {/* About */}
          <section id="about" className="mb-24 scroll-mt-24">
            <SectionLabel className="lg:hidden">ABOUT</SectionLabel>
            <div className="space-y-5">
              <p className="text-xl leading-relaxed text-muted-foreground">
                I'm a bioengineer and researcher building accessible healthcare technology from Addis Ababa. I founded{" "}
                <Highlight>3D CURE</Highlight> to design and manufacture prosthetics and medical devices for patients across Ethiopia who otherwise couldn't afford care.
              </p>
              <p className="text-xl leading-relaxed text-muted-foreground">
                Currently a freshman at <Highlight>Duke University</Highlight> and a research fellow at <Highlight>Stanford SCi3</Highlight>,{" "}
                <Highlight>AHRI</Highlight>, and the <Highlight>Wolfram Summer Research Program</Highlight>. Publishing 3 papers on AI-driven healthcare and 3D-printing.
              </p>
            </div>

            {/* Skills */}
            <div className="mt-10 flex flex-wrap gap-2">
              {[
                "Python", "TensorFlow", "PyTorch", "Java", "React",
                "3D CAD", "Fusion 360", "Computer Vision", "DICOM",
                "Wolfram Language", "Data Analysis",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="mb-24 scroll-mt-24">
            <SectionLabel className="lg:hidden">EXPERIENCE</SectionLabel>
            <div className="space-y-2">
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group relative grid sm:grid-cols-8 gap-2 rounded-lg p-4 hover:bg-card hover:shadow-sm transition-all duration-200 -mx-4"
                >
                  <div className="sm:col-span-2 pt-1 flex flex-col items-start gap-2">
                    {exp.logo && (
                      <div className="w-14 h-14 rounded-lg bg-secondary border border-border/50 flex items-center justify-center overflow-hidden p-2">
                        <img src={exp.logo} alt={`${exp.org} logo`} className="w-full h-full object-contain" />
                      </div>
                    )}
                    <p className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wide">
                      {exp.period}
                    </p>
                  </div>
                  <div className="sm:col-span-6">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                      {exp.role} · {exp.org}
                    </h3>
                    {exp.desc && (
                      <p className="mt-2 text-base text-muted-foreground leading-relaxed">
                        {exp.desc}
                      </p>
                    )}
                    {exp.tags && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
            <a
              href="/Eunchan_Hwang_Resume_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-1 text-base font-semibold text-foreground hover:text-primary transition-colors"
            >
              View Full Resume
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </section>

          {/* Projects */}
          <section id="projects" className="mb-24 scroll-mt-24">
            <SectionLabel className="lg:hidden">PROJECTS</SectionLabel>
            <div className="space-y-2">
              {featuredProjects.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <a
                    href={p.link || "#"}
                    target={p.link ? "_blank" : undefined}
                    rel={p.link ? "noopener noreferrer" : undefined}
                    className="group relative grid sm:grid-cols-8 gap-4 rounded-lg p-4 hover:bg-card hover:shadow-sm transition-all duration-200 -mx-4"
                  >
                    <div className="sm:col-span-3">
                      <div className="rounded-md overflow-hidden border border-border/50 aspect-video">
                        <img
                          src={p.image}
                          alt={`${p.title} project preview`}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-5">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-snug inline-flex items-center gap-1">
                        {p.title}
                        {p.link && <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-all group-hover:-translate-y-0.5" />}
                      </h3>
                      <p className="mt-2 text-base text-muted-foreground leading-relaxed">
                        {p.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Gallery */}
          <section id="gallery" className="mb-24 scroll-mt-24">
            <SectionLabel className="lg:hidden">GALLERY</SectionLabel>
            <p className="text-base text-muted-foreground mb-6 leading-relaxed">
              A visual log of fittings, prints, performances, and outreach trips.
            </p>
            <GallerySection />
          </section>

          {/* Awards */}
          <section id="awards" className="mb-24 scroll-mt-24">
            <SectionLabel className="lg:hidden">AWARDS</SectionLabel>
            <ul className="space-y-3">
              {awards.map((award, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="text-lg text-muted-foreground leading-relaxed pl-5 border-l-2 border-border hover:border-primary hover:text-foreground transition-colors"
                >
                  {award}
                </motion.li>
              ))}
            </ul>

            {/* Publications */}
            <h3 className="text-sm font-bold uppercase tracking-widest text-foreground mt-16 mb-5">Publications</h3>
            <ul className="space-y-3">
              {[
                "AI-based malaria forecasting using satellite data (Oxford)",
                "Domain Generalization of TB diagnosis on Chest X-rays (Cornell/Stanford)",
                "3D-printing technology for medical equipment manufacturing (IJHSR/IYRC/SSRN)",
              ].map((pub, i) => (
                <li key={i} className="text-base text-muted-foreground leading-relaxed pl-5 border-l-2 border-primary/30">
                  {pub}
                </li>
              ))}
            </ul>
          </section>

          {/* Footer */}
          <footer className="text-sm text-muted-foreground/60 leading-relaxed max-w-md">
            <p>
              Design inspired by{" "}
              <a href="https://brittanychiang.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                Brittany Chiang
              </a>
              . Built with React, Tailwind CSS & Framer Motion.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

const SectionLabel = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`text-sm font-bold tracking-widest text-foreground mb-8 sticky top-0 z-10 bg-background/80 backdrop-blur-sm py-4 -mx-6 px-6 lg:mx-0 lg:px-0 ${className}`}>
    {children}
  </h2>
);

const Highlight = ({ children }: { children: React.ReactNode }) => (
  <span className="text-foreground font-medium hover:text-primary transition-colors cursor-default">
    {children}
  </span>
);

export default Index;
