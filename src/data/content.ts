import logo3dcure from "@/assets/logos/3dcure.png";
import logoAhri from "@/assets/logos/ahri.png";
import logoYcrg from "@/assets/logos/ycrg.png";
import logoStanford from "@/assets/logos/stanford.png";
import logoWolfram from "@/assets/logos/wolfram.svg";
import logoTra from "@/assets/logos/tra.png";
import logoFii from "@/assets/logos/fii-new.png";
import imgHand from "@/assets/gallery/hand-prosthetic.jpeg";
import imgFitting from "@/assets/gallery/fitting-patient.jpeg";
import imgOrthosis from "@/assets/gallery/orthosis-suite.png";
import project3dcure from "@/assets/project-3dcure.jpg";
import projectWolfram from "@/assets/project-wolfram.png";
import projectStanford from "@/assets/project-stanford.png";
import projectSpringmass from "@/assets/project-springmass.jpg";
import projectEataway from "@/assets/project-eataway.jpg";
import profilePhoto from "@/assets/profile-photo.jpeg";

export type LinkItem = { label: string; href: string };
export type Metric = { label: string; value: string };
export type Chapter = {
  id: string; name: string; t: number; kicker: string; heading: string;
  body: string[]; metrics: Metric[]; links?: LinkItem[]; thumbs?: { src: string; alt: string }[];
};
export type WorkItem = {
  org: string; role: string; dates: string; impact: string; logo?: string;
  bullets: string[]; tags: string[];
};
export type Publication = {
  authors: string; title: string; venue: string; series?: string; publisher?: string; year: number;
  chip?: string; status: "published" | "in-prep"; pdf?: string; code?: string; key: string;
};
export type Project = {
  title: string; tag: string; image: string; problem: string; approach: string; result: string;
  tags: string[]; links: LinkItem[];
};

export const site = {
  name: "Eunchan Hwang",
  positioning: "I build medical-imaging AI that knows when it's unsure.",
  credentials: "BME + CS @ Duke · Karsh International Scholar · 2× MICCAI 2026 papers",
  email: "eunchan.hwang@duke.edu",
  github: "https://github.com/danielh325",
  linkedin: "https://www.linkedin.com/in/eunchan-hwang",
  resume: "/Eunchan_Hwang_Resume_CV.pdf",
  url: "https://eunchan.lovable.app",
  profilePhoto,
};

export const chapters: Chapter[] = [
  {
    id: "noise", name: "Noise", t: 1000, kicker: "t = 1000 · pure noise",
    heading: site.name, body: [site.positioning], metrics: [
      { label: "degree", value: "BME + CS" }, { label: "MICCAI 2026", value: "2 papers" }, { label: "scholarship", value: "Karsh" },
    ],
  },
  {
    id: "origins", name: "Origins", t: 830, kicker: "t = 830 · origins",
    heading: "Raised between Seoul and Addis Ababa.",
    body: [
      "IB 44/45 at ICS Addis Ababa → Wolfram Summer Research in Boston → MI2RL in Seoul → Duke.",
      "Fluent in English & Korean; elementary Spanish & Amharic.",
    ],
    metrics: [{ label: "IB diploma", value: "44/45" }, { label: "cities", value: "4" }, { label: "languages", value: "4" }],
  },
  {
    id: "hands", name: "Hands", t: 660, kicker: "t = 660 · 3D CURE",
    heading: "Prosthetics, printed for people who couldn't afford them.",
    body: [
      "Founded 3D CURE in March 2024: 150+ war amputees and patients fitted at ~60% lower cost, MOUs with 5 hospitals and 2 med-tech firms, $5,000 raised with the NGO Dumari.",
      "Diana Award · Conrad Challenge Finalist · UNESCO BeChangeMaker Top 30 · MIT LaunchX AwardX 3rd.",
    ],
    metrics: [{ label: "patients fitted", value: "150+" }, { label: "cost reduction", value: "~60%" }, { label: "hospital MOUs", value: "5" }],
    links: [{ label: "3d-cure.vercel.app ↗", href: "https://3d-cure.vercel.app/" }],
    thumbs: [
      { src: imgHand, alt: "Fitted 3D-printed prosthetic hand" },
      { src: imgFitting, alt: "Patient fitting session" },
      { src: imgOrthosis, alt: "Lineup of printed orthoses and braces" },
    ],
  },
  {
    id: "lungs", name: "Lungs", t: 480, kicker: "t = 480 · chest X-ray",
    heading: "The same disease, seen through a model.",
    body: [
      "Sole-author MICCAI 2026 paper: a LoRA-adapted chest X-ray foundation model for TB screening — 0.99 F1 internal, 0.77–0.83 external.",
      "Plus an MRI k-space artifact simulation paper (0.83 micro-F1), and top 1% in the RSNA 2026 Knee Abnormality AI Challenge (6,000+ teams).",
    ],
    metrics: [{ label: "F1 internal", value: "0.99" }, { label: "F1 external", value: "0.77–0.83" }, { label: "RSNA 2026", value: "top 1%" }],
  },
  {
    id: "genome", name: "Genome", t: 300, kicker: "t = 300 · M. tuberculosis",
    heading: "Reading resistance in the genome.",
    body: [
      "At AHRI in Addis Ababa: ~100 M. tuberculosis isolates, WHO catalogue matching and Jaccard K-Modes clustering.",
      "3 novel resistance candidates — Rv3785, Rv0750, ppsA. Manuscript in preparation.",
    ],
    metrics: [{ label: "isolates", value: "~100" }, { label: "novel candidates", value: "3" }],
  },
  {
    id: "uncertainty", name: "Uncertainty", t: 120, kicker: "t = 120 · conformal prediction",
    heading: "Models that raise their hand.",
    body: [
      "Duke CVIT under Prof. Joseph Lo: domain generalization for CT AI, with conformal prediction to flag unreliable predictions.",
      "GAN/diffusion counterfactuals probing race signal and shortcut learning in Merlin CT embeddings.",
    ],
    metrics: [{ label: "lab", value: "Duke CVIT" }, { label: "method", value: "conformal" }],
  },
  {
    id: "signal", name: "Signal", t: 0, kicker: "t = 0 · signal",
    heading: "One disease, three scales — patient, genome, model.",
    body: ["Open to SWE / ML engineering internships."],
    metrics: [{ label: "papers", value: "2" }, { label: "patients", value: "150+" }, { label: "isolates", value: "~100" }],
  },
];

export const work: WorkItem[] = [
  {
    org: "Duke CVIT", role: "Undergraduate Researcher", dates: "Sep 2026 – Present",
    impact: "Conformal prediction to flag unreliable CT AI predictions across domains.",
    bullets: [
      "Domain generalization for CT classification under Prof. Joseph Lo.",
      "Conformal prediction sets that flag uncertain cases for human review.",
      "GAN/diffusion counterfactuals probing race signal and shortcut learning in Merlin CT embeddings.",
    ],
    tags: ["PyTorch", "Conformal prediction", "Diffusion", "CT"],
  },
  {
    org: "MI2RL, Asan Medical Center (Seoul)", role: "AI Engineering Research Intern · Prof. Namkug Kim", dates: "Jun – Jul 2026",
    impact: "Thyroid ultrasound pipeline over ~240k unlabeled images.",
    bullets: [
      "Foundation-model embeddings to organize ~240k unlabeled ultrasound images.",
      "Attentional CNN with FiLM conditioning for nodule classification.",
      "Active-learning loop to prioritize which images to label.",
    ],
    tags: ["PyTorch", "Foundation models", "Active learning", "Ultrasound"],
  },
  {
    org: "Armauer Hansen Research Institute", role: "Visiting Researcher", dates: "Feb 2026 – Present", logo: logoAhri,
    impact: "3 novel TB drug-resistance candidates from ~100 isolates.",
    bullets: [
      "WHO mutation catalogue matching across ~100 M. tuberculosis isolates.",
      "Jaccard K-Modes clustering of resistance profiles.",
      "Candidates Rv3785, Rv0750, ppsA — manuscript in preparation.",
    ],
    tags: ["Python", "Genomics", "Clustering"],
  },
  {
    org: "Yee Collins Research Group", role: "ML Researcher", dates: "Mar 2026 – Present", logo: logoYcrg,
    impact: "Machine-learning research for medical imaging.",
    bullets: ["Model development and evaluation for imaging tasks."],
    tags: ["PyTorch", "ML"],
  },
  {
    org: "Stanford SCI3", role: "Student Researcher & Lab Assistant · Dr. Frezghi Habte", dates: "Mar 2025 – Present", logo: logoStanford,
    impact: "CT/PET segmentation — WMIC 2026 poster.",
    bullets: [
      "CT/PET segmentation research presented as a WMIC 2026 poster.",
      "DICOM compression and PACS backup pipelines for BiRAT.",
      "Designed 3D-printed mouse beds for imaging.",
    ],
    tags: ["Python", "pydicom", "DICOM/PACS", "Segmentation", "Fusion 360"],
  },
  {
    org: "Wolfram Summer Research", role: "Fellow (<8% acceptance)", dates: "Jun – Jul 2025", logo: logoWolfram,
    impact: "Grasp maps & inverse kinematics for prosthetic hands.",
    bullets: [
      "Prosthetic hand grasp maps and inverse kinematics in Wolfram Language.",
      "Below-knee prosthetic FEA and gait analysis.",
    ],
    tags: ["Wolfram Language", "Kinematics", "FEA"],
  },
  {
    org: "3D CURE", role: "Founder & Bioengineer", dates: "Mar 2024 – Present", logo: logo3dcure,
    impact: "150+ patients fitted at ~60% lower cost; 5 hospital MOUs.",
    bullets: [
      "Designed and printed prosthetics, braces and surgical tools for patients and war amputees in Ethiopia.",
      "MOUs with 5 hospitals and 2 med-tech firms; $5,000 raised with NGO Dumari.",
    ],
    tags: ["Fusion 360", "3D printing", "Product"],
  },
];

export const workMore: WorkItem[] = [
  { org: "Universal Limbs", role: "Contributor", dates: "", impact: "Prosthetic design for accessible limbs.", bullets: ["Prosthetic design and fitting support."], tags: ["CAD"] },
  { org: "Developers Ethiopia", role: "Co-founder", dates: "", impact: "AI smart textbooks — 200+ schools / 6,000+ students.", bullets: ["AI-integrated textbooks deployed across 200+ schools reaching 6,000+ students."], tags: ["LLM APIs", "Product"] },
  { org: "Teen Research Association", role: "COO / CTO", dates: "", logo: logoTra, impact: "Research mentoring platform for students.", bullets: ["Ran operations and the platform for a student research community."], tags: ["TypeScript/React", "SQL"] },
  { org: "NX3 Future Impact Initiative", role: "Fellow (1 of 50)", dates: "", logo: logoFii, impact: "8 AI projects across CV, NLP and RL.", bullets: ["Selected as 1 of 50 globally; built 8 AI projects."], tags: ["PyTorch", "CV", "NLP", "RL"] },
];

export const publications: Publication[] = [
  {
    key: "hwang2026tb", authors: "Hwang, E.", year: 2026, status: "published",
    title: "Domain-Aware Tuberculosis Screening with a LoRA-Adapted Chest X-Ray Foundation Model",
    venue: "MICCAI 2026 Workshops (TREAT-MMTB)", series: "LNCS 17265", publisher: "Springer", chip: "0.99 / 0.77–0.83 F1",
  },
  {
    key: "hwang2026kspace", authors: "Hwang, E.", year: 2026, status: "published",
    title: "Physics-Aware k-Space Artifact Simulation for Quality Assessment of Ultra-Low-Field Pediatric Brain MRI",
    venue: "MICCAI 2026 Workshops (LISA)", series: "LNCS 17257", publisher: "Springer", chip: "0.83 micro-F1",
  },
  {
    key: "ahri-tb-resistance", authors: "Hwang, E., et al.", year: 2026, status: "in-prep",
    title: "Novel TB drug-resistance candidates in Ethiopian M. tuberculosis isolates", venue: "In preparation (AHRI)",
  },
];

export const presentations = "WMIC 2026 poster · WTC 2025 · Rice Innovation for Healthcare Access 2025 · MDPI Diagnostics";

export function toBibtex(p: Publication) {
  return `@inproceedings{${p.key},
  author    = {${p.authors.replace(/, E\./, ", Eunchan")}},
  title     = {${p.title}},
  booktitle = {${p.venue}},
  series    = {${p.series ?? ""}},
  publisher = {${p.publisher ?? ""}},
  year      = {${p.year}}
}`;
}

export const projects: Project[] = [
  {
    title: "3D CURE", tag: "Social impact · Hardware", image: project3dcure,
    problem: "Prosthetics are unaffordable for most amputees in Ethiopia.",
    approach: "Scan-to-print workflow for prosthetics and braces, partnered with hospitals for fitting.",
    result: "150+ patients fitted at ~60% lower cost; 5 hospital MOUs.",
    tags: ["Fusion 360", "3D printing", "Clinical partnerships"],
    links: [{ label: "Website ↗", href: "https://3d-cure.vercel.app/" }],
  },
  {
    title: "Prosthetic Hand Kinematics", tag: "Wolfram · Computational", image: projectWolfram,
    problem: "Wrist-driven prosthetic hands need predictable grasps.",
    approach: "Modeled wrist-driven kinematics, grasp maps and force-closure in Wolfram Language.",
    result: "Published on Wolfram Community.",
    tags: ["Wolfram Language", "Inverse kinematics"],
    links: [{ label: "Wolfram Community ↗", href: "https://community.wolfram.com/groups/-/m/t/3503134" }],
  },
  {
    title: "BiRAT DICOM / PACS pipeline", tag: "Stanford SCI3 · Infra", image: projectStanford,
    problem: "Preclinical imaging data was large and backed up by hand.",
    approach: "DICOM compression and automated PACS backup pipelines for the BiRAT platform.",
    result: "Automated, compressed archive of lab imaging studies.",
    tags: ["Python", "pydicom", "DICOM/PACS"],
    links: [{ label: "Stanford SCI3 ↗", href: "https://med.stanford.edu/sci3.html" }],
  },
  {
    title: "Spring-Mass Running Model", tag: "Biomechanics", image: projectSpringmass,
    problem: "Classical spring-mass models ignore the knee.",
    approach: "Extended to a two-segment hip–knee system with phase-based equations of motion.",
    result: "Simulated gait dynamics across stance and flight phases.",
    tags: ["MATLAB", "Dynamics"], links: [],
  },
  {
    title: "EatAway", tag: "Startup · YES Fellowship", image: projectEataway,
    problem: "Surplus food goes to waste while people go hungry.",
    approach: "AI-driven food platform built during the Yale Entrepreneurial Society Fellowship.",
    result: "Entrepreneur in residence, YES Fellowship '26.",
    tags: ["LLM APIs", "TypeScript/React"], links: [],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "ML", items: ["PyTorch", "JAX", "TensorFlow", "Hugging Face", "MONAI", "nnU-Net", "scikit-learn"] },
  { group: "Infra", items: ["CUDA", "DDP/FSDP", "Slurm", "Docker", "GCP", "AWS", "BigQuery", "W&B"] },
  { group: "Imaging", items: ["OpenCV", "SimpleITK", "pydicom", "nibabel", "3D Slicer", "DICOM/PACS"] },
  { group: "Languages", items: ["Python", "C++", "Java", "TypeScript/React", "SQL", "R", "MATLAB"] },
  { group: "AI tooling", items: ["Claude Code", "MCP", "RAG", "LLM APIs"] },
  { group: "CAD", items: ["Fusion 360"] },
];

export const about =
  "I'm Korean and grew up partly in Ethiopia, which is where I first saw how far good medicine can be from the people who need it. Outside the lab I play violin and piano, and both taught me that precision and patience are the same skill. Mostly, I like building things for patients — a printed hand, a pipeline, or a model that knows when to ask for help.";

export const honors = [
  "Karsh International Scholar — Duke full-merit",
  "RSNA 2026 Knee Abnormality AI Challenge — top 1%",
  "Diana Award",
  "IRIS NextGen — Top 10",
  "UNESCO BeChangeMaker — Top 30",
  "MIT LaunchX — Finalist · AwardX 3rd",
  "Conrad Challenge — Finalist",
  "Stanford SCI3 — Best Presentation",
];

export const navSections = [
  { id: "work", label: "Work" }, { id: "research", label: "Research" },
  { id: "projects", label: "Projects" }, { id: "about", label: "About" },
];
