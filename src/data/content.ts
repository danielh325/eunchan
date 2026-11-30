import logo3dcureAsset from "@/assets/logos/3dcure-png.webp.asset.json";
import logoAhriAsset from "@/assets/logos/ahri-png.webp.asset.json";
import logoAsanAsset from "@/assets/logos/asan-png.webp.asset.json";
import logoChiAsset from "@/assets/logos/chi-png.webp.asset.json";
import logoDevelopersEthiopiaAsset from "@/assets/logos/developers-ethiopia-png.webp.asset.json";
import logoDukeAsset from "@/assets/logos/duke-png.webp.asset.json";
import logoDukeCvitAsset from "@/assets/logos/duke-cvit-png.webp.asset.json";
import logoDukeMemsAsset from "@/assets/logos/duke-mems-png.webp.asset.json";
import logoIcsAddisAsset from "@/assets/logos/ics-addis-png.webp.asset.json";
import logoIlluminaAsset from "@/assets/logos/illumina-health-lab-png.webp.asset.json";
import logoIstTanganyikaAsset from "@/assets/logos/ist-tanganyika-png.webp.asset.json";
import logoMcnAsset from "@/assets/logos/mcn-png.webp.asset.json";
import logoMitCriticalDataAsset from "@/assets/logos/mit-critical-data-png.webp.asset.json";
import logoMoonshotAsset from "@/assets/logos/moonshot-png.webp.asset.json";
import logoStanfordMedicineAsset from "@/assets/logos/stanford-medicine-png.webp.asset.json";
import logoTraAsset from "@/assets/logos/tra-png.webp.asset.json";
import logoWolframAsset from "@/assets/logos/wolfram-png.webp.asset.json";
import logoWolframSummerAsset from "@/assets/logos/wolfram-summer-png.webp.asset.json";
import imgHandAsset from "@/assets/gallery/hand-prosthetic-jpeg.webp.asset.json";
import imgFittingAsset from "@/assets/gallery/fitting-patient-jpeg.webp.asset.json";
import imgVoronoiAsset from "@/assets/gallery/yellow-voronoi-brace-jpeg.webp.asset.json";
import project3dcureAsset from "@/assets/project-3dcure-jpg.webp.asset.json";
import projectWolframAsset from "@/assets/project-wolfram-png.webp.asset.json";
import projectStanfordAsset from "@/assets/project-stanford-png.webp.asset.json";
import projectSpringmassAsset from "@/assets/project-springmass-jpg.webp.asset.json";
import projectEatawayAsset from "@/assets/project-eataway-jpg.webp.asset.json";
import profilePhotoAsset from "@/assets/profile-photo-jpeg.webp.asset.json";
import paperTbLoraAsset from "@/assets/paper-tb-lora-page1-png.webp.asset.json";
import paperKspaceAsset from "@/assets/paper-kspace-page1-png.webp.asset.json";
import paperMixstyleAsset from "@/assets/paper-mixstyle-page1-png.webp.asset.json";
import paperWolframHandAsset from "@/assets/paper-wolfram-hand-page1-png.webp.asset.json";
import paperWolframFemAsset from "@/assets/paper-wolfram-fem-page1-png.webp.asset.json";
import kairosInsightsAsset from "@/assets/kairos-insights-png.webp.asset.json";
import kairosFamilyAsset from "@/assets/kairos-family-png.webp.asset.json";
import kairosArchitectureAsset from "@/assets/kairos-architecture-png.webp.asset.json";
import logoDiana from "@/assets/logos/diana.webp.asset.json";
import logoRsna from "@/assets/logos/rsna.webp.asset.json";
import logoConrad from "@/assets/logos/conrad.webp.asset.json";
import logoAisa from "@/assets/logos/aisa.webp.asset.json";
import logoDiamond from "@/assets/logos/diamond.webp.asset.json";
import logoWorldskills from "@/assets/logos/worldskills.webp.asset.json";
import logoLaunchx from "@/assets/logos/launchx.webp.asset.json";
import logoEngineeringOlympiad from "@/assets/logos/engineering-olympiad.webp.asset.json";
import logoMiccai from "@/assets/logos/miccai.webp.asset.json";
import logoStanford from "@/assets/logos/stanford.webp.asset.json";
import logoStanfordAimi from "@/assets/logos/stanford-aimi.webp.asset.json";
import logoNeuromatch from "@/assets/logos/neuromatch.webp.asset.json";
import logoJhu from "@/assets/logos/jhu.webp.asset.json";
import logoMatsuo from "@/assets/logos/matsuo.webp.asset.json";
import logoRoote from "@/assets/logos/roote.webp.asset.json";
import logoRevisionVillage from "@/assets/logos/revision-village.webp.asset.json";

const logo3dcure = logo3dcureAsset.url;
const logoAhri = logoAhriAsset.url;
const logoAsan = logoAsanAsset.url;
const logoChi = logoChiAsset.url;
const logoDevelopersEthiopia = logoDevelopersEthiopiaAsset.url;
const logoDuke = logoDukeAsset.url;
const logoDukeCvit = logoDukeCvitAsset.url;
const logoDukeMems = logoDukeMemsAsset.url;
const logoIcsAddis = logoIcsAddisAsset.url;
const logoIllumina = logoIlluminaAsset.url;
const logoIstTanganyika = logoIstTanganyikaAsset.url;
const logoMcn = logoMcnAsset.url;
const logoMitCriticalData = logoMitCriticalDataAsset.url;
const logoMoonshot = logoMoonshotAsset.url;
const logoStanfordMedicine = logoStanfordMedicineAsset.url;
const logoTra = logoTraAsset.url;
const logoWolfram = logoWolframAsset.url;
const logoWolframSummer = logoWolframSummerAsset.url;
const imgHand = imgHandAsset.url;
const imgFitting = imgFittingAsset.url;
const imgVoronoi = imgVoronoiAsset.url;
const project3dcure = project3dcureAsset.url;
const projectWolfram = projectWolframAsset.url;
const projectStanford = projectStanfordAsset.url;
const projectSpringmass = projectSpringmassAsset.url;
const projectEataway = projectEatawayAsset.url;
const profilePhoto = profilePhotoAsset.url;
const paperTbLora = paperTbLoraAsset.url;
const paperKspace = paperKspaceAsset.url;
const paperMixstyle = paperMixstyleAsset.url;
const paperWolframHand = paperWolframHandAsset.url;
const paperWolframFem = paperWolframFemAsset.url;
const kairosInsights = kairosInsightsAsset.url;
const kairosFamily = kairosFamilyAsset.url;
const kairosArchitecture = kairosArchitectureAsset.url;

export type LinkItem = { label: string; href: string };
export type Metric = { label: string; value: string };
export type Chapter = {
  id: string; name: string; t: number; kicker: string; heading: string;
  body: string[]; metrics: Metric[]; links?: LinkItem[]; thumbs?: { src: string; alt: string }[];
};
export type WorkItem = {
  org: string; role: string; dates: string; location?: string; employment?: string; pi?: string; impact?: string; logo?: string;
  bullets: string[]; tags: string[];
};
export type Publication = {
  key: string; authors: string[]; title: string; venue: string; series?: string; publisher?: string; year?: number;
  chip?: string; chips?: string[]; summary?: string; note?: string; citedBy?: number; image?: string;
  status: "published" | "in-prep"; bibType?: "inproceedings" | "misc"; links: LinkItem[];
};
export type Project = {
  title: string; tag: string; image?: string; images?: string[]; diagram?: string;
  imageAlt?: string; imageAlts?: string[]; diagramAlt?: string;
  summary?: string; problem?: string; approach?: string; result?: string;
  tags: string[]; links: LinkItem[];
};

export const site = {
  name: "Eunchan Hwang",
  positioning: "I build medical-imaging AI and prosthetics that people can trust.",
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
    heading: "Raised across Seoul, Sri Lanka, Tanzania and Ethiopia.",
    body: ["I grew up in Seoul, Sri Lanka, Tanzania and Addis Ababa, and speak English and Korean fluently, with elementary Spanish and Amharic."],
    metrics: [{ label: "IB diploma", value: "44/45" }, { label: "places", value: "6" }, { label: "languages", value: "4" }],
  },
  {
    id: "hands", name: "Hands", t: 715, kicker: "t = 715 · 3D CURE",
    heading: "I print hands and braces for patients who can't afford them.",
    body: [
      "I founded 3D CURE in March 2024 to build 3D-printed prosthetic hands and braces.",
      "The project has served 150+ patients at about 60% lower cost, with MOUs with 5 hospitals and 2 med-tech firms.",
      "It raised $5,000 with the NGO Dumari and is an NVIDIA Inception member.",
    ],
    metrics: [{ label: "patients fitted", value: "150+" }, { label: "cost reduction", value: "~60%" }, { label: "hospital MOUs", value: "5" }],
    links: [{ label: "3d-cure.vercel.app ↗", href: "https://3d-cure.vercel.app/" }],
    thumbs: [
      { src: imgVoronoi, alt: "Yellow 3D-printed Voronoi mesh hand brace" },
      { src: imgHand, alt: "Fitted 3D-printed prosthetic hand" },
      { src: imgFitting, alt: "Patient fitting session" },
    ],
  },
  {
    id: "lungs", name: "Lungs", t: 570, kicker: "t = 570 · chest X-ray + MRI",
    heading: "I test my models on hospitals they have never seen.",
    body: [
      "For TB screening, I adapted a frozen RAD-DINO chest X-ray foundation model with LoRA (rank 16, alpha 16) on attention and MLP linear layers.",
      "Leave-one-imaging-modality-out validation, lung-field cropping, random convolutions and Fourier amplitude perturbation address domain shift; F1 reached 0.99 internally, 0.90 on Shenzhen and Montgomery, and 0.83 on the held-out multi-country challenge set.",
      "For 0.064 T pediatric brain MRI quality assessment (LISA 2026 Task 1a, 244 patients, seven artifact types), physics-based 2-D k-space synthesis, orientation-aware classification, attention-based slice aggregation and MambaOut-Small at 256×256 reached 0.83 micro-F1 on validation.",
    ],
    metrics: [
      { label: "internal F1", value: "0.99" }, { label: "external F1", value: "0.90" },
      { label: "challenge F1", value: "0.83" }, { label: "RSNA 2026", value: "top 1%" },
    ],
  },
  {
    id: "genome", name: "Genome", t: 430, kicker: "t = 430 · M. tuberculosis",
    heading: "Which mutations let tuberculosis survive the drugs?",
    body: [
      "At AHRI, I analyzed about 100 M. tuberculosis isolates and matched variants against the WHO mutation catalogue.",
      "Jaccard-distance K-Modes clustering identified 3 candidate resistance genes: Rv3785, Rv0750 and ppsA.",
    ],
    metrics: [{ label: "isolates", value: "~100" }, { label: "novel candidates", value: "3" }],
  },
  {
    id: "uncertainty", name: "Uncertainty", t: 285, kicker: "t = 285 · conformal prediction",
    heading: "A CT model should flag its own uncertain cases.",
    body: [
      "At Duke CVIT with Prof. Joseph Lo, I work on domain generalization for CT AI with conformal prediction.",
      "GAN and diffusion counterfactuals probe the race signal in Merlin CT embeddings.",
    ],
    metrics: [{ label: "lab", value: "Duke CVIT" }, { label: "method", value: "conformal" }],
  },
  {
    id: "mouse", name: "Mouse", t: 140, kicker: "t = 140 · preclinical imaging",
    heading: "I designed and printed the beds that hold the mice still.",
    body: [
      "At Stanford SCI³ with Dr. Frezghi Habte, I developed CT/PET segmentation and presented the work as a WMIC 2026 poster.",
      "I also built DICOM compression and a PACS pipeline for BiRAT, and designed 3D-printed mouse beds for imaging.",
    ],
    metrics: [{ label: "lab", value: "Stanford SCI³" }, { label: "poster", value: "WMIC 2026" }, { label: "pipeline", value: "DICOM → PACS" }],
    links: [{ label: "Stanford SCI³ ↗", href: "https://med.stanford.edu/sci3.html" }],
  },
  {
    id: "signal", name: "Signal", t: 0, kicker: "t = 0 · signal",
    heading: "What I've built so far.",
    body: [
      "Two MICCAI 2026 workshop papers evaluate TB screening and MRI quality under domain shift.",
      "3D CURE combines 3D printing and clinical partnerships to deliver prosthetics and braces at lower cost.",
    ],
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
    { org: "Wolfram", role: "Wolfram High School Summer Research Fellow", dates: "Jun–Jul 2025", location: "Boston", logo: logoWolframSummer, impact: "Prosthetic-hand grasp maps and inverse kinematics.", bullets: ["Below-knee prosthetic FEM + gait simulation; presented at WTC 2025."], tags: [] },
    { org: "ThinkNeuro", role: "Student Researcher", dates: "Jun–Aug 2025", impact: "Bibliometric study of neural-interface technology for neuroprosthetics.", bullets: [], tags: [] },
  ] },
  { id: "leadership", title: "Founder & leadership", kicker: "02 · Building & leading", items: [
    { org: "3D CURE", role: "Founder & Bioengineer", dates: "Mar 2024–Present", location: "Addis Ababa", logo: logo3dcure, impact: "Prosthetics, braces and casts for 150+ patients at ~60% lower cost.", bullets: ["MOUs with 5 hospitals and 2 med-tech firms; raised $5,000 with NGO Dumari; NVIDIA Inception member."], tags: [] },
    { org: "Millennium Campus Network", role: "UN Millennium Fellow", dates: "Aug 2026–Present", location: "Duke + U.S. & MENA virtual exchange", logo: logoMcn, bullets: [], tags: [] },
    { org: "Moonshot Platform", role: "Moonshot Leader", dates: "Jun 2026–Present", location: "Prague", logo: logoMoonshot, bullets: [], tags: [] },
    { org: "Wolfram", role: "Wolfram|Alpha Student Ambassador", dates: "Aug 2025–Present", logo: logoWolfram, impact: "Mentor and judge at hackathons.", bullets: [], tags: [] },
  ] },
  { id: "service", title: "Service & volunteering", kicker: "03 · Community", compact: true, items: [
    { org: "Corner for Healthcare Innovation (CHi)", role: "3D Printing Engineer", dates: "Dec 2024–Present", logo: logoChi, impact: "Custom 3D-printed colostomy appliances with surgeons.", bullets: [], tags: [] },
    { org: "Teen Research Association", role: "COO & Research Mentor", dates: "Aug 2023–Feb 2026", logo: logoTra, impact: "Taught 40 students, oversaw 20+ papers, reached 2,000+ students.", bullets: [], tags: [] },
    { org: "Developers Ethiopia", role: "President & Lead Developer", dates: "Aug 2023–May 2025", logo: logoDevelopersEthiopia, impact: "Refurbished and donated 40+ computers to under-resourced schools.", bullets: [], tags: [] },
  ] },
];
export const work: WorkItem[] = experienceGroups.flatMap((g) => g.items);

export type EducationItem = { institution: string; degree: string; dates: string; detail?: string; activities?: string[]; logo?: string };
export const education: EducationItem[] = [
  { institution: "Duke University, Pratt School of Engineering", degree: "B.S.E. Biomedical Engineering & Computer Science", dates: "2026–2030", detail: "Karsh International Scholar", logo: logoDuke, activities: ["Karsh Student Advisory Board", "Character Forward Fellowship", "BMES", "e-NABLE", "MEDesign", "Duke IEEE", "DAML", "Duke Business Behind Health", "REMEDY", "Effective Altruism"] },
  { institution: "International Community School of Addis Ababa", degree: "IB Diploma 44/45", dates: "2023–2026", detail: "Math AA HL, Physics HL, CS HL, Economics HL; SAT 1550", logo: logoIcsAddis },
  { institution: "International School of Tanganyika, Dar es Salaam, Tanzania", degree: "IB MYP", dates: "2022–2023", logo: logoIstTanganyika },
];

export const publications: Publication[] = [
  {
    key: "hwang2026tb", authors: ["Hwang, E."], year: 2026, status: "published", bibType: "inproceedings",
    title: "Domain-Aware Tuberculosis Screening with a LoRA-Adapted Chest X-Ray Foundation Model",
    venue: "MICCAI 2026 Workshops (TREAT-MMTB)", series: "LNCS 17265", publisher: "Springer", image: paperTbLora,
    chip: "F1 0.99 internal · 0.90 external · 0.83 challenge set",
    chips: ["F1 0.99 internal", "0.90 external", "0.83 challenge set"],
    summary: "A frozen RAD-DINO chest X-ray foundation model was adapted with LoRA (rank 16, alpha 16) on attention and MLP linear layers. Leave-one-imaging-modality-out validation, lung-field cropping, random convolutions and Fourier amplitude perturbation address domain shift. F1 reached 0.99 internally, 0.90 on the external Shenzhen and Montgomery sets and 0.83 on the held-out multi-country challenge set.",
    links: [],
  },
  {
    key: "hwang2026kspace", authors: ["Hwang, E."], year: 2026, status: "published", bibType: "inproceedings",
    title: "Physics-Aware k-Space Artifact Simulation for Quality Assessment of Ultra-Low-Field Pediatric Brain MRI",
    venue: "MICCAI 2026 Workshops (LISA)", series: "LNCS 17257", publisher: "Springer", image: paperKspace,
    chip: "0.83 micro-F1 · 0.064 T MRI · 244 patients",
    chips: ["0.83 micro-F1", "0.064 T MRI", "244 patients"],
    summary: "This study assesses 0.064 T pediatric brain MRI quality for LISA 2026 Task 1a across 244 patients and seven artifact types. Physics-based synthesis creates zipper, motion and banding artifacts in 2-D k-space. An orientation-aware classifier with attention-based slice aggregation and fine-tuned MambaOut-Small at 256×256 achieved 0.83 micro-F1 on validation.",
    links: [],
  },
  {
    key: "garhyan2026bkp", authors: ["Garhyan, A.", "Hwang, E.", "Chen, B.", "Ahmed, S."], year: 2026, status: "published", bibType: "misc",
    title: "Modeling Below-the-Knee Prosthetics Using FEM and SLIP Dynamics",
    venue: "Wolfram Emerging Leaders Program (WELP25)", image: paperWolframFem,
    links: [{ label: "Wolfram Community", href: "https://community.wolfram.com/groups/-/m/t/3641221" }],
  },
  {
    key: "hwang2025mixstyle", authors: ["Hwang, E."], year: 2025, status: "published", bibType: "inproceedings",
    title: "Domain Generalization of Tuberculosis Detection in Chest X-Rays through MixStyle and Multi-Level Augmentation",
    venue: "MDPI Diagnostics Sci-Forum / SSRN", chip: "Shenzhen acc 66% → 89%", image: paperMixstyle,
    note: "IRIS CS Research Fellowship, mentored by Prof. Eric Sakk (Cornell)", citedBy: 3,
    links: [
      { label: "Paper", href: "https://sciforum.net/paper/33925" },
      { label: "SSRN", href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5644210" },
    ],
  },
  {
    key: "hwang2025hand", authors: ["Hwang, E."], year: 2025, status: "published", bibType: "misc",
    title: "Helping Hand to Africa: Prosthetic Hand's Kinetic Movement and Force-Closure Grasping Analysis",
    venue: "Wolfram Technology Conference 2025", image: paperWolframHand,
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
    title: "Kairos", tag: "Hackathon project · iOS",
    summary: "A family's own call and text channel. It learns when each person actually picks up, then books family calls at times that work across time zones. It only knows when you talk, never what you say.",
    problem: "Families spread across time zones miss each other's calls, and the schedule people type in rarely matches when they really answer.",
    approach: "Each person gets a Beta prior for every half-hour from their onboarding answers. Answered calls, missed calls and text replies update it, with a 28-day half-life so old habits fade. A constrained Thompson sampler picks the 45-minute slot that maximises the chance everyone picks up, minus a fairness cost that rotates who takes the inconvenient hour, and never rings anyone below a 20% pickup chance. An insight agent flags where the typed schedule disagrees with behaviour and asks before changing it.",
    result: "In simulation (30 seeds, 8 weeks, 4 people) the learner reached 34–36% all-answer calls against 29% for the typed schedule and 36% for an oracle. When someone's schedule shifted in week 5, the typed schedule fell to 14–24% while the learner recovered within a week.",
    tags: ["Swift", "iOS widgets", "Live Activities", "Supabase", "Deno edge functions", "TypeScript", "Claude API", "Thompson sampling"],
    links: [{ label: "GitHub →", href: "https://github.com/Loph8/kairo" }],
    images: [kairosInsights, kairosFamily],
    imageAlts: ["Kairos Insights screen showing predicted pickup times", "Kairos Family screen showing family members and scheduled calls"],
    diagram: kairosArchitecture,
    diagramAlt: "Kairos technical architecture diagram",
  },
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
  "I study biomedical engineering and computer science at Duke as a Karsh International Scholar. My work spans medical-imaging AI, domain generalization, tuberculosis genomics and 3D-printed prosthetics, including two MICCAI 2026 workshop papers and 3D CURE. I also play violin and piano.";

export type Honor = { year: string; title: string; issuer?: string; note?: string; description?: string; logo?: string };
export const awards: Honor[] = [
  {
    year: "2026", title: "Karsh International Scholarship", issuer: "Duke University", note: "Full-merit", logo: logoDuke,
    description: "Duke's merit scholarship for international students. Covers tuition, room, board and fees, plus three funded summers. Nine Karsh scholars were named in the Class of 2030.",
  },
  {
    year: "2026", title: "Diana Award", logo: logoDiana.url,
    description: "Established in 1999 in memory of Diana, Princess of Wales, to recognise young people for social action and humanitarian work. The 2026 roll of honour named 198 recipients from 44 countries.",
  },
  {
    year: "2026", title: "RSNA Knee Abnormality Detection AI Challenge", issuer: "RSNA", note: "Top 1% of 6,000+ teams", logo: logoRsna.url,
    description: "The Radiological Society of North America's annual medical-imaging machine-learning competition, hosted on Kaggle.",
  },
  {
    year: "2026", title: "Conrad Challenge Innovator & Finalist", note: "Health & Nutrition (Conrad)", logo: logoConrad.url,
    description: "Global innovation and entrepreneurship competition for teams aged 13 to 18, run by Space Center Houston. Finalists are the judges' top teams in each category, invited to pitch at the Innovation Summit at Space Center Houston.",
  },
  {
    year: "2026", title: "AISA Award for Excellence", issuer: "Association of International Schools in Africa", logo: logoAisa.url,
    description: "Given by the Association of International Schools in Africa to a final-year student for academic achievement, leadership, integrity and service.",
  },
  {
    year: "2026", title: "Young Planet Leader", note: "April · for 3D CURE",
    description: "Youth programme of the nonprofit Heal The Planet that features young environmental leaders.",
  },
  {
    year: "2026", title: "AISA Connie Buford Community Engagement Student Leader Award", issuer: "AISA", note: "$1,500 grant", logo: logoAisa.url,
    description: "AISA's award for outstanding service-learning leadership, with a US$1,500 project grant.",
  },
  {
    year: "2026", title: "Diamond Challenge Semi-Finalist", logo: logoDiamond.url,
    description: "University of Delaware Horn Entrepreneurship's global high-school entrepreneurship competition, with $100,000 in annual awards. More than 7,400 teams from 137 countries have taken part.",
  },
  {
    year: "2026", title: "UNESCO BeChangeMaker Top 30", logo: logoWorldskills.url,
    description: "Social-entrepreneurship accelerator run by WorldSkills and the HP Foundation, supported by UNESCO-UNEVOC. 30 teams were selected from 700 applications across 77 countries in 2026.",
  },
  {
    year: "2026", title: "LaunchX AwardX 3rd Place", logo: logoLaunchx.url,
    description: "Pitch competition run by LaunchX, the entrepreneurship programme that began at MIT in 2012.",
  },
  {
    year: "2025", title: "International Engineering Olympiad Gold Distinction", note: "Represented Ethiopia", logo: logoEngineeringOlympiad.url,
    description: "Online individual engineering exam for high-school students, with gold, silver and bronze medals.",
  },
  {
    year: "2025", title: "IRIS NextGen Scholar", note: "1 of 10 global full-scholarship recipients",
    description: "Indigo Research scholarship funding six weeks of professor-mentored research toward a paper.",
  },
  {
    year: "2024–25", title: "ISSEA STEAM Tournament Silver Medal", note: "MVP 2024 & 2025 · team captain",
    description: "Annual STEAM championship of the eight-school International Schools of Southern and Eastern Africa conference.",
  },
];
export const honors: string[] = awards.map((a) => [a.year, a.title, a.issuer, a.note].filter(Boolean).join(" · "));
export type Program = { title: string; issuer?: string; year: number; description?: string; logo?: string };
export const programs: Program[] = [
  {
    title: "RISE-MICCAI Publication Accelerator", issuer: "MICCAI Society", year: 2026, logo: logoMiccai.url,
    description: "MICCAI Society network, founded in 2020, supporting researchers from underrepresented regions.",
  },
  { title: "Probability for AI", issuer: "Stanford", year: 2026, logo: logoStanford.url },
  { title: "VC Foundations Workshop", issuer: "Duke I&E", year: 2026, logo: logoDuke },
  { title: "Neuromatch Deep Learning", year: 2026, logo: logoNeuromatch.url },
  { title: "Stanford AIMI Symposium Participant", year: 2026, logo: logoStanfordAimi.url },
  { title: "JHU Global Health Leaders Conference Delegate", year: 2026, logo: logoJhu.url },
  { title: "GCI World", issuer: "Matsuo-Iwasawa Lab, U-Tokyo", year: 2026, logo: logoMatsuo.url },
  { title: "Awareness 360 Fellowship", year: 2026 },
  { title: "Roote RF9 Fellowship", year: 2026, logo: logoRoote.url },
  { title: "Revision Village Advisory Panel", year: 2026, logo: logoRevisionVillage.url },
  { title: "Wolfram Technology Conference Presenter", year: 2025, logo: logoWolfram },
];
export type HeroAction = LinkItem & { primary: boolean };
export const hero = {
  kicker: "BME + CS @ Duke · Karsh International Scholar",
  actions: [
    { label: "View work", href: "/work", primary: true },
    { label: "Résumé", href: site.resume, primary: false },
  ] satisfies HeroAction[],
  stats: ["2 MICCAI 2026 papers", "Top 1% RSNA 2026 (6,000+ teams)", "150+ patients served by 3D CURE"],
};
export const socialLinks: (LinkItem & { icon: "github" | "linkedin" | "scholar" | "email" })[] = [
  { label: "GitHub", href: site.github, icon: "github" },
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "Google Scholar", href: site.scholar, icon: "scholar" },
  { label: "Email", href: `mailto:${site.email}`, icon: "email" },
];

export type PageId = "story" | "work" | "research" | "projects" | "awards" | "gallery";
export const pages: { id: PageId; path: string; title: string; intro: string; preview: string }[] = [
  { id: "story", path: "/", title: "Story", intro: "Signal from Noise", preview: "Medical-imaging AI, 3D-printed prosthetics and technical research." },
  { id: "work", path: "/work", title: "Work", intro: "Research and engineering, from clinical imaging to accessible prosthetics.", preview: "Duke CVIT, Asan MI2RL, AHRI, Stanford SCI³" },
  { id: "research", path: "/research", title: "Research", intro: "Medical-imaging AI, domain generalization and computational biomechanics.", preview: "MICCAI papers, TB screening, prosthetic biomechanics" },
  { id: "projects", path: "/projects", title: "Projects", intro: "Technical systems for medical imaging, prosthetics and family communication.", preview: "Kairos, 3D CURE, hand kinematics, BiRAT" },
  { id: "awards", path: "/awards", title: "Awards", intro: "Recognition for research, engineering and social impact.", preview: "Karsh Scholar, Diana Award, RSNA, Conrad Challenge" },
  { id: "gallery", path: "/gallery", title: "Gallery", intro: "Prosthetics, research, outreach, music and the people behind the work.", preview: "Photos from 3D CURE, research, outreach and performances" },
];
export const workSubnav = experienceGroups.map((g) => ({ href: `#${g.id}`, label: g.id === "service" ? "Service" : g.title }));
export const awardsSubnav = [{ href: "#honors", label: "Honors" }, { href: "#certifications", label: "Certifications" }];
export const ui = {
  skipStory: "Skip story →", cv: "CV", notFound: "Not found", resume: "Résumé", resumePdf: "Résumé PDF ↗", menu: "Open menu", navigation: "Navigation",
  education: "Education", educationKicker: "Academic path", activities: "Activities", experience: "Experience", current: "Current", pi: "PI:",
  honors: "Honors & awards", honorsKicker: "Recognition", certifications: "Certifications & programs", programsKicker: "Learning & exchange", toolkit: "Toolkit", toolkitKicker: "Methods & tools",
  interactive: "← interactive version", print: "Print", publications: "Publications", projects: "Projects", next: "Next:", about: "About", skills: "Skills", gallery: "Gallery", viewWork: "View work →",
  email: "Email", copied: "Copied ✓", github: "GitHub", linkedin: "LinkedIn", scholar: "Scholar",
  inPreparation: "In preparation",
  bibtex: "BibTeX", bibtexCopied: "BibTeX copied", presentations: "presentations ·", citedBy: "Cited by",
  commandPlaceholder: "Jump to a page or run an action…", noResults: "No results.", pages: "Pages",
  story: "Story", actions: "Actions", openResume: "Open résumé (PDF)", openScholar: "Open Google Scholar",
  copyEmail: "Copy email", liteOn: "Turn lite mode on", liteOff: "Turn lite mode off", textVersion: "Text version (/cv)", howItWorks: "How this works", howItWorksLink: "how this works ↗", textVersionLink: "text version", liteMode: "lite mode",
  exploreKicker: "EXPLORE", exploreTitle: "Where to go next",
  firstPage: "First page of", viewFirstPage: "View first page of",
  contact: "Contact", googleScholar: "Google Scholar", modeOn: "on", modeOff: "off", copyright: "© 2026 Eunchan Hwang",
};
