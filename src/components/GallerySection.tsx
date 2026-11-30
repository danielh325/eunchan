import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import img1 from "@/assets/gallery/chi-poster.jpeg";
import img2 from "@/assets/gallery/chi-booth.jpeg";
import img3 from "@/assets/gallery/hand-prosthetic.jpeg";
import img4 from "@/assets/gallery/orthosis-suite.png";
import img5 from "@/assets/gallery/cast.png";
import img6 from "@/assets/gallery/finger-splints.png";
import img7 from "@/assets/gallery/wrist-brace-brown.png";
import img8 from "@/assets/gallery/prosthetic-hand-tan.png";
import img9 from "@/assets/gallery/thumb-splint.png";
import img10 from "@/assets/gallery/green-splint.png";
import img11 from "@/assets/gallery/yellow-voronoi-brace.jpeg";
import img12 from "@/assets/gallery/fitting-patient.jpeg";
import img13 from "@/assets/gallery/printing-makerbot.jpeg";
import img14 from "@/assets/gallery/slicer-preview.jpeg";
import img15 from "@/assets/gallery/fitting-closeup.png";
import img16 from "@/assets/gallery/cad-housing.png";
import img17 from "@/assets/gallery/cad-hand-mesh.png";
import img18 from "@/assets/gallery/5km-run-poster.png";
import img19 from "@/assets/gallery/hospital-scan.png";
import img20 from "@/assets/gallery/christmas-concert.jpg";
import img21 from "@/assets/gallery/ethiopia-computer-lab.jpg";
import img22 from "@/assets/gallery/ethiopia-classroom.jpg";
import img23 from "@/assets/gallery/violin-solo.jpg";
import img24 from "@/assets/gallery/piano-performance.jpg";
import img25 from "@/assets/gallery/ethiopia-team.jpg";
import img26 from "@/assets/gallery/childhood-portrait.png";
import img27 from "@/assets/gallery/vr-workshop.jpg";
import img28 from "@/assets/gallery/mural-painting.jpg";
import img29 from "@/assets/gallery/vex-robot.jpeg";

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
            <img
              src={p.src}
              alt={p.caption}
              loading="lazy"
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
              <img
                src={filtered[open].src}
                alt={filtered[open].caption}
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