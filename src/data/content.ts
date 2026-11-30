import logo3dcure from "@/assets/logos/3dcure.png";
import logoAhri from "@/assets/logos/ahri.png";
import logoAsan from "@/assets/logos/asan.png";
import logoAsu from "@/assets/logos/asu.png";
import logoChi from "@/assets/logos/chi.png";
import logoCompassion from "@/assets/logos/compassion.png";
import logoCureInternational from "@/assets/logos/cure-international.png";
import logoDevelopersEthiopia from "@/assets/logos/developers-ethiopia.png";
import logoDuke from "@/assets/logos/duke.png";
import logoDukeCvit from "@/assets/logos/duke-cvit.png";
import logoDukeMems from "@/assets/logos/duke-mems.png";
import logoEffectiveAltruism from "@/assets/logos/effective-altruism.png";
import logoIcsAddis from "@/assets/logos/ics-addis.png";
import logoIllumina from "@/assets/logos/illumina-health-lab.png";
import logoIstTanganyika from "@/assets/logos/ist-tanganyika.png";
import logoMcn from "@/assets/logos/mcn.png";
import logoMitCriticalData from "@/assets/logos/mit-critical-data.png";
import logoMoonshot from "@/assets/logos/moonshot.png";
import logoStanfordMedicine from "@/assets/logos/stanford-medicine.png";
import logoTed from "@/assets/logos/ted.png";
import logoTra from "@/assets/logos/tra.png";
import logoUniversalLimbs from "@/assets/logos/universal-limbs.png";
import logoWolfram from "@/assets/logos/wolfram.png";
import logoWolframSummer from "@/assets/logos/wolfram-summer.png";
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
  org: string; role: string; dates: string; location?: string; employment?: string; pi?: string; impact?: string; logo?: string;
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
  tagline: "I build medical-imaging AI and prosthetics that people can trust.",
  credentials: "BME + CS @ Duke · Karsh International Scholar",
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
      site.positioning,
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

export type ExperienceGroup = { id: string; title: string; kicker: string; compact?: boolean; items: WorkItem[] };
export const experienceGroups: ExperienceGroup[] = [
  { id: "research-experience", title: "Research", kicker: "01 · Clinical & computational", items: [
    { org: "Illumina Health Lab", role: "Researcher", dates: "Nov 2026–Present", location: "Remote", employment: "Part-time", logo: logoIllumina, bullets: [], tags: [] },
    { org: "Zalvanos Lab, Duke MEMS", role: "Research Assistant", dates: "Oct 2026–Present", location: "Durham, NC", pi: "Michael Zalvanos", logo: logoDukeMems, bullets: [], tags: [] },
    { org: "Center for Virtual Imaging Trials (CVIT), Duke School of Medicine", role: "Undergraduate Researcher", dates: "Sep 2026–Present", pi: "Joseph Lo", logo: logoDukeCvit, impact: "Domain generalization for CT AI with conformal prediction.", bullets: ["GAN/diffusion counterfactuals testing race signal in Merlin CT embeddings."], tags: [] },
    { org: "MI2RL, Asan Medical Center", role: "AI Engineering Research Intern", dates: "Jun 2026–Present", location: "Seoul", pi: "Namkug Kim", logo: logoAsan, impact: "Thyroid ultrasound pipeline over ~240,000 images.", bullets: ["Foundation-model embeddings, Attentional CNN + FiLM, and active learning.", "Two sole-author MICCAI 2026 workshop papers; top 1% in RSNA 2026 Knee."], tags: [] },
    { org: "MIT Critical Data", role: "Student Researcher", dates: "May 2026–Present", employment: "Part-time", logo: logoMitCriticalData, impact: "Bias in HIV therapy guidelines.", bullets: ["Reducing large clinical datasets via coreset selection."], tags: [] },
    { org: "Bioinformatics Dept., Armauer Hansen Research Institute", role: "Visiting Researcher", dates: "Feb 2026–Present", location: "Addis Ababa", logo: logoAhri, impact: "Pipeline on ~100 M. tuberculosis isolates using WHO catalogue + Jaccard K-Modes.", bullets: ["Three novel resistance candidates: Rv3785, Rv0750, ppsA; manuscript in preparation."], tags: [] },
    { org: "Stanford Center for Innovation in In-Vivo Imaging (SCi3), Stanford School of Medicine", role: "Research Assistant", dates: "Aug 2024–Oct 2026", location: "Remote", pi: "Frezghi Habte", logo: logoStanfordMedicine, impact: "CT/PET segmentation in Imalytics and a novel MRI mouse bed.", bullets: ["DICOM compression/PACS pipelines for BiRAT; poster at WMIC 2026."], tags: [] },
    { org: "Molecular Imaging Techniques, Stanford School of Medicine", role: "Summer Fellow", dates: "Jun–Aug 2025", logo: logoStanfordMedicine, impact: "Symposium talk on AI-driven medical image analysis.", bullets: [], tags: [] },
    { org: "Wolfram", role: "Wolfram High School Summer Research Fellow", dates: "Jun–Jul 2025", location: "Boston", logo: logoWolframSummer, impact: "Prosthetic-hand grasp maps and inverse kinematics.", bullets: ["Acceptance <8%; below-knee prosthetic FEM + gait simulation; presented at WTC 2025."], tags: [] },
    { org: "ThinkNeuro", role: "Student Researcher", dates: "Jun–Aug 2025", impact: "Bibliometric study of neural-interface technology for neuroprosthetics.", bullets: [], tags: [] },
  ] },
  { id: "leadership", title: "Founder & leadership", kicker: "02 · Building & leading", items: [
    { org: "3D CURE", role: "Founder & Bioengineer", dates: "Mar 2024–Present", location: "Addis Ababa", logo: logo3dcure, impact: "Prosthetics, braces and casts for 150+ patients at ~60% lower cost.", bullets: ["MOUs with 5 hospitals and 2 med-tech firms; raised $5,000 with NGO Dumari; NVIDIA Inception support."], tags: [] },
    { org: "Millennium Campus Network", role: "UN Millennium Fellow", dates: "Aug 2026–Present", location: "Duke + U.S. & MENA virtual exchange", logo: logoMcn, bullets: [], tags: [] },
    { org: "Moonshot Platform", role: "Moonshot Leader", dates: "Jun 2026–Present", location: "Prague", logo: logoMoonshot, bullets: [], tags: [] },
    { org: "Wolfram", role: "Wolfram|Alpha Student Ambassador", dates: "Aug 2025–Present", logo: logoWolfram, impact: "Mentor and judge at hackathons.", bullets: [], tags: [] },
  ] },
  { id: "service", title: "Service & volunteering", kicker: "03 · Community", compact: true, items: [
    { org: "Corner for Healthcare Innovation (CHi)", role: "3D Printing Engineer", dates: "Dec 2024–Present", logo: logoChi, impact: "Custom 3D-printed colostomy appliances with surgeons.", bullets: [], tags: [] },
    { org: "Burn Care", role: "3D Printing Technician", dates: "Feb 2025–Apr 2026", logo: logoCureInternational, bullets: [], tags: [] },
    { org: "Universal Limbs", role: "3D CAD Designer", dates: "Feb 2025–Jan 2026", logo: logoUniversalLimbs, impact: "Upper-limb prosthetics for patients in Egypt, Tunisia and Gaza (Fusion 360).", bullets: [], tags: [] },
    { org: "Teen Research Association", role: "COO & Research Mentor", dates: "Aug 2023–Feb 2026", logo: logoTra, impact: "Taught 40 students, oversaw 20+ papers, reached 2,000+ students.", bullets: [], tags: [] },
    { org: "Developers Ethiopia", role: "President & Lead Developer", dates: "Aug 2023–May 2025", logo: logoDevelopersEthiopia, impact: "Refurbished and donated 40+ computers to under-resourced schools.", bullets: [], tags: [] },
    { org: "TEDx ICS Youth Addis", role: "Operations Lead", dates: "Oct 2025–Mar 2026", logo: logoTed, impact: "A Thousand Stories.", bullets: [], tags: [] },
    { org: "Compassion International", role: "Letter Translator", dates: "Aug 2023–Jun 2025", logo: logoCompassion, impact: "200+ letters.", bullets: [], tags: [] },
    { org: "Duke Effective Altruism", role: "Member", dates: "Aug 2026–Present", logo: logoEffectiveAltruism, bullets: [], tags: [] },
  ] },
];
export const work: WorkItem[] = experienceGroups.flatMap((g) => g.items);

export type EducationItem = { institution: string; degree: string; dates: string; detail?: string; activities?: string[]; logo?: string };
export const education: EducationItem[] = [
  { institution: "Duke University, Pratt School of Engineering", degree: "B.S.E. Biomedical Engineering & Computer Science", dates: "2026–2030", detail: "Karsh International Scholar", logo: logoDuke, activities: ["Karsh Student Advisory Board", "Character Forward Fellowship", "BMES", "e-NABLE", "MEDesign", "Duke IEEE", "DAML", "Duke Business Behind Health", "REMEDY", "Effective Altruism"] },
  { institution: "International Community School of Addis Ababa", degree: "IB Diploma 44/45", dates: "2023–2026", detail: "Math AA HL, Physics HL, CS HL, Economics HL; SAT 1550", logo: logoIcsAddis },
  { institution: "International School of Tanganyika, Dar es Salaam, Tanzania", degree: "IB MYP", dates: "2022–2023", logo: logoIstTanganyika },
  { institution: "Arizona State University", degree: "Dual enrollment", dates: "2026", detail: "CHM 114 Chemistry for Engineers (A)", logo: logoAsu },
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

export type SkillGroup = { group: string; items: string[] };
export const skills: SkillGroup[] = [
  { group: "ML & AI", items: ["PyTorch", "JAX", "TensorFlow", "Hugging Face", "scikit-learn", "MONAI", "nnU-Net", "LoRA / foundation models", "conformal prediction", "diffusion & GANs", "RAG", "LLM APIs", "MCP", "Claude Code"] },
  { group: "Languages", items: ["Python", "C++", "Java", "JavaScript", "React", "SQL", "PHP", "R", "MATLAB", "Bash", "LaTeX", "Wolfram Language"] },
  { group: "Infrastructure", items: ["CUDA", "PyTorch DDP/FSDP", "Slurm", "Docker", "Git", "AWS", "GCP", "BigQuery", "FastAPI", "Weights & Biases"] },
  { group: "Medical imaging", items: ["OpenCV", "SimpleITK", "pydicom", "nibabel", "3D Slicer", "Imalytics", "DICOM/PACS"] },
  { group: "Hardware & CAD", items: ["Fusion 360", "3D printing (FDM)", "FEM simulation", "prosthetics & orthotics design"] },
  { group: "Spoken", items: ["English and Korean (fluent)", "Spanish and Amharic (elementary)"] },
];

export const about =
  "I'm Korean, grew up partly in Addis Ababa, and now study biomedical engineering and computer science at Duke as a Karsh International Scholar. Most Wednesdays I'm thinking about one patient's hand; the rest of the week, about how a model behaves on a hospital it has never seen. Off the keyboard I play violin and piano.";

export type Honor = { year: string; title: string; issuer?: string; note?: string };
export const awards: Honor[] = [
  { year: "2026", title: "RSNA Knee Abnormality Detection AI Challenge", issuer: "RSNA", note: "Top 1% of 6000+ teams" },
  { year: "2026", title: "Karsh International Scholarship", issuer: "Duke", note: "Full-merit" },
  { year: "2026", title: "Diana Award" },
  { year: "2026", title: "AISA Award of Excellence", issuer: "Association of International Schools in Africa" },
  { year: "2026", title: "Young Planet Leader", note: "April · for 3D CURE" },
  { year: "2026", title: "Connie Buford Community Engagement Student Leader Award", issuer: "AISA", note: "$1,500 grant" },
  { year: "2026", title: "Conrad Challenge Innovator & Finalist; Diamond Challenge Semi-Finalist", note: "Health & Nutrition (Conrad)" },
  { year: "2026", title: "UNESCO BeChangeMaker Top 30; MIT LaunchX AwardX 3rd Place" },
  { year: "2025", title: "International Engineering Olympiad Gold Distinction", note: "Represented Ethiopia" },
  { year: "2025", title: "IRIS NextGen Scholar", note: "1 of 10 global full-scholarship recipients" },
  { year: "2025", title: "Presenter, Innovation for Healthcare Access", issuer: "Rice 360" },
  { year: "2024–25", title: "ISSEA STEAM Tournament Silver Medal", note: "MVP 2024 & 2025 · team captain" },
];
export const honors: string[] = awards.map((a) => [a.year, a.title, a.issuer, a.note].filter(Boolean).join(" · "));
export type Program = { title: string; issuer?: string; year: number };
export const programs: Program[] = [
  { title: "RISE-MICCAI Publication Accelerator", issuer: "MICCAI Society", year: 2026 },
  { title: "Probability for AI", issuer: "Stanford", year: 2026 },
  { title: "VC Foundations Workshop", issuer: "Duke I&E", year: 2026 },
  { title: "Neuromatch Deep Learning", year: 2026 },
  { title: "Stanford AIMI Symposium Participant", year: 2026 },
  { title: "JHU Global Health Leaders Conference Delegate", year: 2026 },
  { title: "GCI World", issuer: "Matsuo-Iwasawa Lab, U-Tokyo", year: 2026 },
  { title: "Awareness 360 Fellowship", year: 2026 },
  { title: "Roote RF9 Fellowship", year: 2026 },
  { title: "Revision Village Advisory Panel", year: 2026 },
  { title: "Wolfram Technology Conference Presenter", year: 2025 },
];
export type HeroAction = LinkItem & { primary: boolean };
export const hero = {
  kicker: "BME + CS @ Duke · Karsh International Scholar",
  actions: [
    { label: "View work", href: "/work", primary: true },
    { label: "Résumé", href: site.resume, primary: false },
  ] satisfies HeroAction[],
  stats: ["2 MICCAI 2026 papers", "Top 1% RSNA 2026 (6000+ teams)", "150+ patients served by 3D CURE"],
};
export const socialLinks: (LinkItem & { icon: "github" | "linkedin" | "scholar" | "email" })[] = [
  { label: "GitHub", href: site.github, icon: "github" },
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "Google Scholar", href: site.scholar, icon: "scholar" },
  { label: "Email", href: `mailto:${site.email}`, icon: "email" },
];

export type PageId = "story" | "work" | "research" | "projects" | "awards" | "gallery";
export const pages: { id: PageId; path: string; title: string; intro: string; preview: string }[] = [
  { id: "story", path: "/", title: "Story", intro: "Signal from Noise", preview: "Hands, scans and the work of earning trust." },
  { id: "work", path: "/work", title: "Work", intro: "Research and engineering, from clinical imaging to accessible prosthetics.", preview: "Duke CVIT, Asan MI2RL, AHRI, Stanford SCI³" },
  { id: "research", path: "/research", title: "Research", intro: "Medical-imaging AI, domain generalization and computational biomechanics.", preview: "MICCAI papers, TB screening, prosthetic biomechanics" },
  { id: "projects", path: "/projects", title: "Projects", intro: "From an early prototype to something people can rely on.", preview: "3D CURE, hand kinematics, BiRAT, EatAway" },
  { id: "awards", path: "/awards", title: "Awards", intro: "Recognition for research, engineering and social impact.", preview: "Karsh Scholar, Diana Award, RSNA, Conrad Challenge" },
  { id: "gallery", path: "/gallery", title: "Gallery", intro: "Prosthetics, research, outreach, music and the people behind the work.", preview: "Photos from 3D CURE, research, outreach and performances" },
];
export const workSubnav = experienceGroups.map((g) => ({ href: `#${g.id}`, label: g.id === "service" ? "Service" : g.title }));
export const awardsSubnav = [{ href: "#honors", label: "Honors" }, { href: "#certifications", label: "Certifications" }];
export const ui = {
  skipStory: "Skip story →", cv: "CV", notFound: "Not found", resume: "Résumé", resumePdf: "Résumé PDF ↗", menu: "Open menu", navigation: "Navigation",
  education: "Education", educationKicker: "Academic path", activities: "Activities", experience: "Experience", current: "Current", pi: "PI:", more: "More", less: "Less",
  honors: "Honors & awards", honorsKicker: "Recognition", certifications: "Certifications & programs", programsKicker: "Learning & exchange", toolkit: "Toolkit", toolkitKicker: "Methods & tools",
  interactive: "← interactive version", print: "Print", publications: "Publications", projects: "Projects", next: "Next:", about: "About", skills: "Skills", gallery: "Gallery", viewWork: "View work →",
  email: "Email", copied: "Copied ✓", github: "GitHub", linkedin: "LinkedIn", scholar: "Scholar",
  showLess: "Show less ↑", showMore: "Show more ↓", inPreparation: "In preparation",
  bibtex: "BibTeX", bibtexCopied: "BibTeX copied", presentations: "presentations ·", citedBy: "Cited by",
  commandPlaceholder: "Jump to a page or run an action…", noResults: "No results.", pages: "Pages",
  story: "Story", actions: "Actions", openResume: "Open résumé (PDF)", openScholar: "Open Google Scholar",
  copyEmail: "Copy email", liteOn: "Turn lite mode on", liteOff: "Turn lite mode off", textVersion: "Text version (/cv)",
  exploreKicker: "EXPLORE", exploreTitle: "Where to go next",
};
