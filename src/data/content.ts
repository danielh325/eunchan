import brace from '@/assets/gallery/yellow-voronoi-brace.jpeg';
import fitting from '@/assets/gallery/fitting-patient.jpeg';
import hand from '@/assets/gallery/hand-prosthetic.jpeg';
import printer from '@/assets/gallery/printing-makerbot.jpeg';
import cad from '@/assets/gallery/cad-hand-mesh.png';
import team from '@/assets/gallery/ethiopia-team.jpg';
import poster from '@/assets/gallery/chi-poster.jpeg';

export type Row = { when: string; title: string; description: string; metric?: string; href?: string };
export const site = {
  name: 'Eunchan Hwang', resume: '/Eunchan_Hwang_Resume_CV.pdf',
  lede: 'I build medical-imaging models that know when they’re unsure, and prosthetics for people who can’t afford them.',
  meta: 'BME + CS at Duke · Karsh International Scholar · 2 MICCAI 2026 papers',
  links: [
    { label: 'Scholar', href: 'https://scholar.google.com/citations?user=YrZVmdQAAAAJ' },
    { label: 'GitHub', href: 'https://github.com/danielh325' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/eunchan-hwang' },
    { label: 'eunchan.hwang@duke.edu', href: 'mailto:eunchan.hwang@duke.edu' },
  ],
  nav: [{id:'work',label:'Work'}, {id:'papers',label:'Papers'}, {id:'projects',label:'Projects'}],
  resumeLabel: 'Résumé', resumeButton: 'Résumé (PDF)',
  cxr: { fig: 'Fig. 1', caption: 'A real chest radiograph rebuilt from about 160,000 dots, run backward through a diffusion noise schedule. My TB screening model reads images like this one.', note: 'upper lobe, where TB hides', again: 'Sample again', alt: 'Chest radiograph by Mikael Häggström', step: (t:number) => `t = ${t}` },
  story: {
    label: 'Why medicine', title: 'I almost didn’t knock.',
    first: 'In Addis Ababa I met a 14-year-old who needed a hand brace. It took weeks of visits and a stack of failed prints before she trusted me with it. The final brace was a Voronoi mesh. She chose yellow and said her grandfather’s name. He had fought in the Korean War.',
    before: 'That brace became ', link: '3D CURE', href: 'https://3d-cure.vercel.app/', after: '. We fit braces, casts and prosthetics for war amputees at about 60% lower cost.',
    pull: 'Trust first; design second.', image: brace, caption: 'The yellow Voronoi brace.',
    facts: [{value:'150+',label:'patients'}, {value:'5',label:'partner hospitals'}, {value:'~60%',label:'lower cost'}],
  },
  ct: { label:'Now · Duke CVIT', title:'A model should say when it doesn’t know.', body:'CT models break when the hospital or scanner changes. With Prof. Joseph Lo, I use conformal prediction to measure that uncertainty and flag the scans a model shouldn’t answer.', fig:'Fig. 2', caption:'Abdominal CT as a point cloud: bone, skin and gas boundaries from 112 slices at 3 mm. Scroll to move the slice, drag to rotate.', mobileCaption:'Abdominal CT as a point cloud: bone, skin and gas boundaries from 112 slices at 3 mm.', sliderLabel:'Axial CT slice', volumeLabel:'Rotatable abdominal CT point cloud', sliceLabel:'Axial abdominal CT slice', z:(z:number)=>`z = ${z} mm` },
  headings: {work:'Research and engineering',papers:'Publications',projects:'Projects',skills:'Skills',gallery:'From the workshop'},
  labels: {work:'Work',papers:'Papers',projects:'Projects'},
  gallery: [
    {src:fitting,caption:'Fitting a patient.'}, {src:hand,caption:'A printed prosthetic hand.'},
    {src:printer,caption:'At the MakerBot.'}, {src:cad,caption:'A hand, in CAD.'},
    {src:team,caption:'The team in Ethiopia.'}, {src:poster,caption:'From the workshop to the clinic.'},
  ], close:'Close photograph',
  footer:'Looking for SWE, ML, and research internships, Summer 2027.',
  credits:'Chest radiograph by Mikael Häggström, CC0, via Wikimedia Commons. CT volume: TotalSegmentator example scan, Apache-2.0. Figures are rendered live in WebGL.',
};
export const work:Row[] = [
  {when:'2026 – now',title:'Duke CVIT · Undergraduate Researcher',description:'Domain generalization for CT AI with conformal prediction. GAN and diffusion counterfactuals to test for race shortcuts in Merlin CT embeddings.'},
  {when:'Summer 2026',title:'MI2RL, Asan Medical Center · AI Engineering Intern',description:'Thyroid ultrasound pipeline over ~240k unlabeled images using foundation-model embeddings and active learning. ',metric:'Top 1%',},
  {when:'2026 – now',title:'Armauer Hansen Research Institute · Visiting Researcher',description:'Genomics of ~100 M. tuberculosis isolates. Found three new resistance candidates (Rv3785, Rv0750, ppsA).'},
  {when:'2025 – now',title:'Stanford SCI³ · Student Researcher',description:'CT/PET segmentation, DICOM compression and PACS pipelines for the BiRAT project.'},
  {when:'2024 – now',title:'3D CURE · Founder',description:'Low-cost prosthetics in Addis Ababa. MOUs with 5 hospitals and 2 med-tech firms. Diana Award.'},
];
export const workMetricSuffix = ' of 6,000+ teams in the RSNA 2026 knee challenge.';
export const papers:Row[] = [
  {when:'MICCAI 2026 · TREAT-MMTB',title:'Domain-Aware Tuberculosis Screening with a LoRA-Adapted Chest X-Ray Foundation Model',description:'Sole author. ',metric:'F1 0.99'},
  {when:'MICCAI 2026 · LISA',title:'Physics-Aware k-Space Artifact Simulation for Quality Assessment of Ultra-Low-Field Pediatric Brain MRI',description:'Sole author. ',metric:'0.83 micro-F1'},
  {when:'SSRN 2025',title:'MixStyle Domain Generalization for TB Chest X-Rays',description:'Shenzhen accuracy 66% → 89%.',href:'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5644210'},
  {when:'WELP 2026',title:'Below-the-Knee Prosthetic: FEM and SLIP Gait Simulation',description:'With Garhyan, Chen, Ahmed.',href:'https://community.wolfram.com/groups/-/m/t/3641221'},
];
export const paperMetricSuffix = [' internal, 0.77–0.83 external.', '.'];
export const projects:Row[] = [
  {when:'2025 · Wolfram',title:'Prosthetic hand grasp maps & inverse kinematics.',description:'Presented at ',metric:'WTC 2025',href:'https://community.wolfram.com/groups/-/m/t/3503134'},
  {when:'2025 – now · Stanford SCI³',title:'BiRAT DICOM compression + PACS pipeline',description:'3D-printed mouse beds for imaging precision.'},
  {when:'2026 · MI2RL',title:'Thyroid ultrasound active learning',description:'Foundation-model embeddings, Attentional CNN + FiLM. ',metric:'~240,000 unlabeled images'},
  {when:'2026 · RSNA',title:'Knee Abnormality Detection challenge',description:'',metric:'top 1% of 6,000+ teams'},
  {when:'2026 · AHRI',title:'TB resistance genomics pipeline',description:'WHO catalogue + Jaccard K-Modes. ',metric:'~100 isolates · 3 novel candidates'},
];
export const skills = [
  'ML — PyTorch, JAX, Hugging Face, MONAI, nnU-Net, CUDA, DDP/FSDP',
  'Imaging — DICOM/PACS, SimpleITK, pydicom, 3D Slicer, OpenCV',
  'Software — Python, C++, TypeScript/React, FastAPI, Docker, Slurm, GCP/AWS',
];
