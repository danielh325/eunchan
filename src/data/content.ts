import logo3dcure from "@/assets/logos/3dcure.png";
import logoAhri from "@/assets/logos/ahri.png";
import logoYcrg from "@/assets/logos/ycrg.png";
import logoStanford from "@/assets/logos/stanford.png";
import logoWolfram from "@/assets/logos/wolfram.svg";
import logoTra from "@/assets/logos/tra.png";
import logoFii from "@/assets/logos/fii-new.png";
import imgHand from "@/assets/gallery/hand-prosthetic.jpeg";
import imgFitting from "@/assets/gallery/fitting-patient.jpeg";
import imgVoronoi from "@/assets/gallery/yellow-voronoi-brace.jpeg";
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
  body: string[]; metrics: Metric[];
  /** short italic line carrying the "trust" through-line */ narrative?: string; links?: LinkItem[]; thumbs?: { src: string; alt: string }[];
};
export type WorkItem = {
  org: string; role: string; dates?: string; location?: string; impact?: string; logo?: string;
  bullets: string[]; tags: string[];
};
export type Publication = {
  key: string; authors: string[]; title: string; venue: string; series?: string; publisher?: string; year?: number;
  chip?: string; summary?: string; note?: string; citedBy?: number;
  status: "published" | "in-prep"; bibType?: "inproceedings" | "misc"; links: LinkItem[];
};
export type Project = {
  title: string; tag: string; image: string; summary?: string; problem?: string; approach?: string; result?: string;
  tags: string[]; links: LinkItem[];
};

export const site = {
  name: "Eunchan Hwang",
  positioning: "I almost didn't knock.",
  tagline: "I build medical-imaging AI — and prosthetics — that people can trust.",
  credentials: "BME + CS @ Duke · Karsh International Scholar · 2× MICCAI 2026 papers",
  email: "eunchan.hwang@duke.edu",
  github: "https://github.com/danielh325",
  linkedin: "https://www.linkedin.com/in/eunchan-hwang",
  scholar: "https://scholar.google.com/citations?user=YrZVmdQAAAAJ",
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
    id: "origins", name: "Origins", t: 860, kicker: "t = 860 · origins",
    heading: "Raised across Seoul, Tanzania and Ethiopia.",
    body: [
      "Grew up in Seoul, Tanzania and Addis Ababa; IB 44/45 at ICS Addis Ababa → Wolfram Summer Research in Boston → MI2RL in Seoul → Duke.",
      "Fluent in English & Korean; elementary Spanish & Amharic.",
    ],
    narrative: "In Addis Ababa, people of Asian descent are often met with suspicion, and on the street China or Yellow frequently replaced my name. I learned to earn trust slowly, one conversation and one imperfect Amharic sentence at a time. Moving between Korea, Tanzania and Ethiopia taught me to arrive as the newcomer, listen first, and earn my place.",
    metrics: [{ label: "IB diploma", value: "44/45" }, { label: "places", value: "5" }, { label: "languages", value: "4" }],
  },
  {
    id: "hands", name: "Hands", t: 715, kicker: "t = 715 · 3D CURE",
    heading: "Prosthetics, printed for people who couldn't afford them.",
    body: [
      "Founded 3D CURE in March 2024: 150+ war amputees and patients fitted at ~60% lower cost, MOUs with 5 hospitals and 2 med-tech firms, $5,000 raised with the NGO Dumari.",
      "Diana Award · Conrad Challenge Finalist · UNESCO BeChangeMaker Top 30 · MIT LaunchX AwardX 3rd.",
    ],
    narrative: "The fourteen-year-old on the ward bed would not meet my eyes; coarse stitches held her fingers curled. I asked, in my best Amharic, to measure her hand, and she laughed at my pronunciation before correcting it. Over weeks of visits, through failed prints and a stubborn printer on Saturday mornings, the brace grew from a flat splint into a breathable Voronoi mesh, printed in the red, yellow and green of the Ethiopian flag. We unfolded her fingers by degrees. When her rehabilitation ended, she chose yellow and said my name for the first time. I still knock on that door every Wednesday.",
    metrics: [{ label: "patients fitted", value: "150+" }, { label: "cost reduction", value: "~60%" }, { label: "hospital MOUs", value: "5" }],
    links: [{ label: "3d-cure.vercel.app ↗", href: "https://3d-cure.vercel.app/" }],
    thumbs: [
      { src: imgVoronoi, alt: "Yellow 3D-printed Voronoi mesh hand brace" },
      { src: imgHand, alt: "Fitted 3D-printed prosthetic hand" },
      { src: imgFitting, alt: "Patient fitting session" },
    ],
  },
  {
    id: "lungs", name: "Lungs", t: 570, kicker: "t = 570 · chest X-ray",
    heading: "The same disease, seen through a model.",
    body: [
      "Sole-author MICCAI 2026 paper: a LoRA-adapted chest X-ray foundation model for TB screening — 0.99 F1 internal, 0.77–0.83 external.",
      "Plus an MRI k-space artifact simulation paper (0.83 micro-F1), and top 1% in the RSNA 2026 Knee Abnormality AI Challenge (6,000+ teams).",
    ],
    narrative: "A model that reaches 0.99 F1 on familiar data but 0.77 to 0.83 abroad has not yet earned trust. Closing that gap is the problem I work on.",
    metrics: [{ label: "internal F1", value: "0.99" }, { label: "external F1", value: "0.77–0.83" }, { label: "RSNA 2026", value: "top 1%" }],
  },
  {
    id: "genome", name: "Genome", t: 430, kicker: "t = 430 · M. tuberculosis",
    heading: "Reading resistance in the genome.",
    body: [
      "At AHRI in Addis Ababa: ~100 M. tuberculosis isolates, WHO catalogue matching and Jaccard K-Modes clustering.",
      "3 novel resistance candidates — Rv3785, Rv0750, ppsA. Manuscript in preparation.",
    ],
    narrative: "The same disease, one scale down: which mutations allow tuberculosis to survive the drugs patients rely on.",
    metrics: [{ label: "isolates", value: "~100" }, { label: "novel candidates", value: "3" }],
  },
  {
    id: "uncertainty", name: "Uncertainty", t: 285, kicker: "t = 285 · conformal prediction",
    heading: "Models that raise their hand.",
    body: [
      "Duke CVIT under Prof. Joseph Lo: domain generalization for CT AI, with conformal prediction to flag unreliable predictions.",
      "GAN/diffusion counterfactuals probing race signal and shortcut learning in Merlin CT embeddings.",
    ],
    narrative: "Trust also requires a model to recognize the limits of what it knows. Conformal prediction allows a CT model to flag its own uncertain cases for a clinician.",
    metrics: [{ label: "lab", value: "Duke CVIT" }, { label: "method", value: "conformal" }],
  },
  {
    id: "mouse", name: "Mouse", t: 140, kicker: "t = 140 · preclinical imaging",
    heading: "Before patients, there's the mouse bed.",
    body: [
      "At Stanford SCI³ under Dr. Frezghi Habte: computer-vision CT/PET segmentation, presented as a WMIC 2026 poster.",
      "Programmed DICOM compression software and PACS pipelines for the BiRAT project, and engineered 3D-printed mouse beds for imaging precision.",
    ],
    narrative: "Trust in a scan begins before any patient, with an animal held perfectly still. I designed and printed the beds that hold them.",
    metrics: [{ label: "lab", value: "Stanford SCI³" }, { label: "poster", value: "WMIC 2026" }, { label: "pipeline", value: "DICOM → PACS" }],
    links: [{ label: "Stanford SCI³ ↗", href: "https://med.stanford.edu/sci3.html" }],
  },
  {
    id: "signal", name: "Signal", t: 0, kicker: "t = 0 · signal",
    heading: "Trust first; design second.",
    body: ["That is how hands, and people, unfold."],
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
    org: "Yee Collins Research Group", role: "Machine Learning Researcher", dates: "Mar 2026 – Present", logo: logoYcrg,
    bullets: [], tags: [],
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
  { org: "Universal Limbs", role: "3D CAD Designer / Prosthetist", dates: "Feb 2025 – Present", location: "Vancouver, Canada (remote)", impact: "Modular prosthetics in SolidWorks / Fusion 360: 30% faster fabrication, 20% lower cost.", bullets: [], tags: ["SolidWorks", "Fusion 360"] },
  { org: "Developers Ethiopia", role: "Co-founder", impact: "AI smart textbooks — 200+ schools / 6,000+ students.", bullets: [], tags: [] },
  { org: "Teen Research Association", role: "COO / CTO", logo: logoTra, bullets: [], tags: [] },
  { org: "NX3 Future Impact Initiative", role: "Fellow (1 of 50)", logo: logoFii, impact: "8 AI projects.", bullets: [], tags: [] },
];

export const publications: Publication[] = [
  {
    key: "hwang2026tb", authors: ["Hwang, E."], year: 2026, status: "published", bibType: "inproceedings",
    title: "Domain-Aware Tuberculosis Screening with a LoRA-Adapted Chest X-Ray Foundation Model",
    venue: "MICCAI 2026 Workshops (TREAT-MMTB)", series: "LNCS 17265", publisher: "Springer",
    chip: "F1 0.99 internal · 0.77–0.83 external",
    summary: "RAD-DINO + LoRA, validated leave-one-modality-out, with lung cropping, random convolutions and Fourier amplitude perturbation to fight shortcut learning.",
    links: [],
  },
  {
    key: "hwang2026kspace", authors: ["Hwang, E."], year: 2026, status: "published", bibType: "inproceedings",
    title: "Physics-Aware k-Space Artifact Simulation for Quality Assessment of Ultra-Low-Field Pediatric Brain MRI",
    venue: "MICCAI 2026 Workshops (LISA)", series: "LNCS 17257", publisher: "Springer", chip: "0.833 micro-F1",
    summary: "Synthesizes zipper, motion and banding artifacts directly in k-space for 0.064 T pediatric MRI QA, with orientation-aware classification and attention-based slice aggregation (MambaOut).",
    links: [],
  },
  {
    key: "hwang2025mixstyle", authors: ["Hwang, E."], year: 2025, status: "published", bibType: "inproceedings",
    title: "Domain Generalization of Tuberculosis Detection in Chest X-Rays through MixStyle and Multi-Level Augmentation",
    venue: "MDPI Diagnostics Sci-Forum / SSRN", chip: "Shenzhen acc 66% → 89%",
    note: "IRIS CS Research Fellowship, mentored by Prof. Eric Sakk (Cornell)", citedBy: 3,
    links: [
      { label: "Paper", href: "https://sciforum.net/paper/33925" },
      { label: "SSRN", href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5644210" },
    ],
  },
  {
    key: "garhyan2026bkp", authors: ["Garhyan, A.", "Hwang, E.", "Chen, B.", "Ahmed, S."], year: 2026, status: "published", bibType: "misc",
    title: "Modeling Below-the-Knee Prosthetics Using FEM and SLIP Dynamics",
    venue: "Wolfram Emerging Leaders Program (WELP25)",
    links: [{ label: "Wolfram Community", href: "https://community.wolfram.com/groups/-/m/t/3641221" }],
  },
  {
    key: "hwang2025hand", authors: ["Hwang, E."], year: 2025, status: "published", bibType: "misc",
    title: "Helping Hand to Africa: Prosthetic Hand's Kinetic Movement and Force-Closure Grasping Analysis",
    venue: "Wolfram Technology Conference 2025",
    links: [{ label: "Wolfram Community", href: "https://community.wolfram.com/groups/-/m/t/3503134" }],
  },
  {
    key: "ahri-tb-resistance", authors: [], status: "in-prep",
    title: "Novel TB drug-resistance candidates (Rv3785, Rv0750, ppsA) in Ethiopian M. tuberculosis isolates",
    venue: "In preparation (AHRI)", links: [],
  },
];

export const presentations = "WMIC 2026 poster · WTC 2025 · Rice Innovation for Healthcare Access 2025 · MDPI Diagnostics";

export function toBibtex(p: Publication) {
  const url = p.links[0]?.href;
  const fields: [string, string | number | undefined][] = [
    ["author", p.authors.map((a) => (a === "Hwang, E." ? "Hwang, Eunchan" : a)).join(" and ")],
    ["title", p.title],
    [p.bibType === "misc" ? "howpublished" : "booktitle", p.venue],
    ["series", p.series], ["publisher", p.publisher], ["year", p.year], ["url", url],
  ];
  const body = fields.filter(([, v]) => v !== undefined && v !== "").map(([k, v]) => `  ${k.padEnd(12)}= {${v}}`).join(",\n");
  return `@${p.bibType ?? "misc"}{${p.key},\n${body}\n}`;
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
    problem: "Preclinical CT/PET studies produce large DICOM volumes that are slow to store and share.",
    approach: "Wrote DICOM compression software and PACS backup pipelines, plus CV-based CT/PET segmentation.",
    result: "Presented at WMIC 2026 (poster) and Rice Innovation for Healthcare Access 2025.",
    tags: ["Python", "pydicom", "PACS", "Segmentation"],
    links: [{ label: "Stanford SCI3 ↗", href: "https://med.stanford.edu/sci3.html" }],
  },
  {
    title: "Below-Knee Prosthetic: FEM + SLIP", tag: "Biomechanics", image: projectSpringmass,
    problem: "A below-knee prosthesis must be strong enough for body weight yet compliant enough for natural gait.",
    approach: "FEM stress/strain under stance-phase load + a spring-loaded inverted pendulum (SLIP) model extended to a two-segment hip–knee system.",
    result: "Derived how effective leg stiffness varies with joint stiffness and knee angle across a stride.",
    tags: ["Wolfram Language", "FEM", "Dynamics"],
    links: [{ label: "Wolfram Community ↗", href: "https://community.wolfram.com/groups/-/m/t/3641221" }],
  },
  {
    title: "EatAway", tag: "Startup · YES Fellowship", image: projectEataway,
    summary: "Entrepreneur-in-residence, Yale Entrepreneurial Society Fellowship 2026 — building an AI-driven food platform.",
    tags: [], links: [],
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
  "I'm Korean, grew up partly in Addis Ababa, and now study biomedical engineering and computer science at Duke as a Karsh International Scholar. Most Wednesdays I'm thinking about one patient's hand; the rest of the week, about how a model behaves on a hospital it has never seen. Off the keyboard I play violin and piano.";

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

export type PageId = "story" | "work" | "research" | "projects" | "awards";
export const pages: { id: PageId; path: string; title: string; intro: string; preview: string }[] = [
  { id: "story", path: "/", title: "Story", intro: "Signal from Noise", preview: "Hands, scans and the work of earning trust." },
  { id: "work", path: "/work", title: "Work", intro: "Research and engineering, from clinical imaging to accessible prosthetics.", preview: "Duke CVIT, Asan MI2RL, AHRI, Stanford SCI³" },
  { id: "research", path: "/research", title: "Research", intro: "Medical-imaging AI, domain generalization and computational biomechanics.", preview: "MICCAI papers, TB screening, prosthetic biomechanics" },
  { id: "projects", path: "/projects", title: "Projects", intro: "From an early prototype to something people can rely on.", preview: "3D CURE, hand kinematics, BiRAT, EatAway" },
  { id: "awards", path: "/awards", title: "Awards", intro: "Recognition for research, engineering and social impact.", preview: "Karsh Scholar, Diana Award, RSNA, Conrad Challenge" },
];
export const ui = {
  skipStory: "Skip story →", cv: "CV", notFound: "Not found", resume: "Résumé", resumePdf: "Résumé PDF ↗", menu: "Open menu", navigation: "Navigation",
  next: "Next:", about: "About", skills: "Skills", gallery: "Gallery", viewWork: "View work →",
  email: "Email", copied: "Copied ✓", github: "GitHub", linkedin: "LinkedIn", scholar: "Scholar",
  showLess: "Show less ↑", showMore: "Show more ↓", inPreparation: "In preparation",
  bibtex: "BibTeX", bibtexCopied: "BibTeX copied", presentations: "presentations ·", citedBy: "Cited by",
  commandPlaceholder: "Jump to a page or run an action…", noResults: "No results.", pages: "Pages",
  story: "Story", actions: "Actions", openResume: "Open résumé (PDF)", openScholar: "Open Google Scholar",
  copyEmail: "Copy email", liteOn: "Turn lite mode on", liteOff: "Turn lite mode off", textVersion: "Text version (/cv)",
};
