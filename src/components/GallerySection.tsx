import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AssetImage from "@/components/AssetImage";

import img1Asset from "@/assets/gallery/chi-poster-jpeg.webp.asset.json";
import img2Asset from "@/assets/gallery/chi-booth-jpeg.webp.asset.json";
import img3Asset from "@/assets/gallery/hand-prosthetic-jpeg.webp.asset.json";
import img4Asset from "@/assets/gallery/orthosis-suite-png.webp.asset.json";
import img5Asset from "@/assets/gallery/cast-png.webp.asset.json";
import img6Asset from "@/assets/gallery/finger-splints-png.webp.asset.json";
import img7Asset from "@/assets/gallery/wrist-brace-brown-png.webp.asset.json";
import img8Asset from "@/assets/gallery/prosthetic-hand-tan-png.webp.asset.json";
import img9Asset from "@/assets/gallery/thumb-splint-png.webp.asset.json";
import img10Asset from "@/assets/gallery/green-splint-png.webp.asset.json";
import img11Asset from "@/assets/gallery/yellow-voronoi-brace-jpeg.webp.asset.json";
import img12Asset from "@/assets/gallery/fitting-patient-jpeg.webp.asset.json";
import img13Asset from "@/assets/gallery/printing-makerbot-jpeg.webp.asset.json";
import img14Asset from "@/assets/gallery/slicer-preview-jpeg.webp.asset.json";
import img15Asset from "@/assets/gallery/fitting-closeup-png.webp.asset.json";
import img16Asset from "@/assets/gallery/cad-housing-png.webp.asset.json";
import img17Asset from "@/assets/gallery/cad-hand-mesh-png.webp.asset.json";
import img18Asset from "@/assets/gallery/5km-run-poster-png.webp.asset.json";
import img19Asset from "@/assets/gallery/hospital-scan-png.webp.asset.json";
import img20Asset from "@/assets/gallery/christmas-concert-jpg.webp.asset.json";
import img21Asset from "@/assets/gallery/ethiopia-computer-lab-jpg.webp.asset.json";
import img22Asset from "@/assets/gallery/ethiopia-classroom-jpg.webp.asset.json";
import img23Asset from "@/assets/gallery/violin-solo-jpg.webp.asset.json";
import img24Asset from "@/assets/gallery/piano-performance-jpg.webp.asset.json";
import img25Asset from "@/assets/gallery/ethiopia-team-jpg.webp.asset.json";
import img26Asset from "@/assets/gallery/childhood-portrait-png.webp.asset.json";
import img27Asset from "@/assets/gallery/vr-workshop-jpg.webp.asset.json";
import img28Asset from "@/assets/gallery/mural-painting-jpg.webp.asset.json";
import img29Asset from "@/assets/gallery/vex-robot-jpeg.webp.asset.json";

const img1 = img1Asset.url;
const img2 = img2Asset.url;
const img3 = img3Asset.url;
const img4 = img4Asset.url;
const img5 = img5Asset.url;
const img6 = img6Asset.url;
const img7 = img7Asset.url;
const img8 = img8Asset.url;
const img9 = img9Asset.url;
const img10 = img10Asset.url;
const img11 = img11Asset.url;
const img12 = img12Asset.url;
const img13 = img13Asset.url;
const img14 = img14Asset.url;
const img15 = img15Asset.url;
const img16 = img16Asset.url;
const img17 = img17Asset.url;
const img18 = img18Asset.url;
const img19 = img19Asset.url;
const img20 = img20Asset.url;
const img21 = img21Asset.url;
const img22 = img22Asset.url;
const img23 = img23Asset.url;
const img24 = img24Asset.url;
const img25 = img25Asset.url;
const img26 = img26Asset.url;
const img27 = img27Asset.url;
const img28 = img28Asset.url;
const img29 = img29Asset.url;

type Photo = { src: string; caption: string; category: string };

const photos: Photo[] = [
  { src: img3, caption: "Fitted prosthetic hand", category: "3D CURE" },
  { src: img20, caption: "Christmas concert — piano & violin", category: "Music" },
  { src: img4, caption: "Orthosis & brace lineup", category: "3D CURE" },
  { src: img21, caption: "Computer lab outreach, Addis Ababa", category: "Outreach" },
  { src: img12, caption: "Patient fitting session", category: "3D CURE" },
  { src: img1, caption: "Conference poster presentation", category: "Research" },
  { src: img8, caption: "Tan prosthetic hand assembly", category: "3D CURE" },
  { src: img23, caption: "Violin solo performance", category: "Music" },
  { src: img17, caption: "CAD — articulated hand mesh", category: "Design" },
  { src: img13, caption: "MakerBot printing in progress", category: "3D CURE" },
  { src: img22, caption: "Classroom session, Ethiopia", category: "Outreach" },
  { src: img7, caption: "Custom wrist brace", category: "3D CURE" },
  { src: img27, caption: "VR workshop with students", category: "Outreach" },
  { src: img16, caption: "CAD — prosthesis housing", category: "Design" },
  { src: img10, caption: "Green dynamic splint", category: "3D CURE" },
  { src: img2, caption: "3D CURE booth", category: "3D CURE" },
  { src: img24, caption: "Piano performance", category: "Music" },
  { src: img11, caption: "Voronoi-patterned brace", category: "Design" },
  { src: img15, caption: "Fitting closeup", category: "3D CURE" },
  { src: img19, caption: "Hospital scan review", category: "Research" },
  { src: img25, caption: "Team in Ethiopia", category: "Outreach" },
  { src: img28, caption: "Mural painting with students", category: "Outreach" },
  { src: img6, caption: "Finger splints batch", category: "3D CURE" },
  { src: img29, caption: "VEX robotics build", category: "Robotics" },
  { src: img14, caption: "Slicer preview", category: "Design" },
  { src: img18, caption: "5K charity run poster", category: "Outreach" },
  { src: img5, caption: "Cast prototype", category: "3D CURE" },
  { src: img9, caption: "Thumb splint", category: "3D CURE" },
  { src: img26, caption: "Younger years", category: "Personal" },
];

const categories = ["All", "3D CURE", "Research", "Outreach", "Design", "Music", "Robotics", "Personal"];

const GallerySection = () => {
  const [filter, setFilter] = useState<string>("All");
  const [open, setOpen] = useState<number | null>(null);

  const filtered = filter === "All" ? photos : photos.filter((p) => p.category === filter);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered.length]);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <Button variant="ghost"
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-md px-3 py-1 font-mono text-sm transition-colors ${
              filter === c
                ? "border border-button-primary-border bg-button-primary text-button-primary-foreground hover:bg-button-primary-hover hover:text-button-primary-foreground"
                : "border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </Button>
        ))}
      </div>

      <div className="columns-1 gap-4 [column-fill:_balance] sm:columns-2 lg:columns-3">
        {filtered.map((p, i) => (
          <motion.button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: (i % 6) * 0.04 }}
            className="group relative mb-4 block w-full overflow-hidden rounded-md border border-border/50 break-inside-avoid"
          >
            <AssetImage
              src={p.src}
              alt={p.caption}
              loading="lazy"
              sizes="(min-width: 1180px) 356px, (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 640px) calc((100vw - 96px) / 2), calc(100vw - 40px)"
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-background/85 via-background/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="p-3 text-left">
                <p className="text-sm font-semibold uppercase text-amber font-mono">
                  {p.category}
                </p>
                <p className="text-base text-foreground">{p.caption}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={filtered[open].caption}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-background/95 backdrop-blur-sm p-4"
            onClick={() => setOpen(null)}
          >
            <button
              onClick={() => setOpen(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpen((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
              }}
              className="absolute left-4 text-muted-foreground hover:text-foreground"
              aria-label="Previous"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpen((i) => (i === null ? null : (i + 1) % filtered.length));
              }}
              className="absolute right-4 text-muted-foreground hover:text-foreground"
              aria-label="Next"
            >
              <ChevronRight size={32} />
            </button>
            <motion.figure
              key={filtered[open].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="max-w-5xl max-h-[85vh] flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <AssetImage
                src={filtered[open].src}
                alt={filtered[open].caption}
                sizes="(min-width: 1056px) 1024px, calc(100vw - 32px)"
                loading="eager"
                className="max-h-[78vh] w-auto rounded-md object-contain"
              />
              <figcaption className="text-base text-muted-foreground text-center">
                <span className="font-semibold uppercase tracking-wider text-amber font-mono mr-2">
                  {filtered[open].category}
                </span>
                {filtered[open].caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GallerySection;