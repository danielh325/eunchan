import { useCallback, useMemo, useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
import StageSlot from "@/components/stage/StageSlot";
import { ui, type Photo } from "@/data/content";
import { imageDimensions } from "@/data/imageDimensions";

/** The scroll-driven photo corridor with its caption and a marker for every photo. */
export default function PhotoFlight({ photos, onOpen }: { photos: Photo[]; onOpen: (index: number, from: HTMLButtonElement | null) => void }) {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const items = useMemo(() => photos.map((photo) => {
    const { width = 4, height = 3 } = imageDimensions[photo.src] ?? {};
    return { id: photo.src, label: photo.caption, image: photo.src, aspect: width / height };
  }), [photos]);
  const onActive = useCallback((index: number) => setActive(index), []);
  const current = photos[Math.min(active, photos.length - 1)];

  function flyTo(index: number) {
    const node = section.current, stage = node?.firstElementChild;
    if (!node || !stage) return;
    const start = node.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top);
    window.scrollTo({ top: start + (index / Math.max(1, photos.length - 1)) * (node.clientHeight - stage.clientHeight), behavior: "smooth" });
  }

  return (
    <section ref={section} aria-label={ui.gallery} className="flight" style={{ "--photos": photos.length } as React.CSSProperties}>
      <div className="flight-stage">
        <StageSlot className="absolute inset-0" view={{ kind: "flight", photos: items, onActive, onPick: (id) => onOpen(photos.findIndex((photo) => photo.src === id), null) }} />
        <div className="flight-caption">
          <button type="button" className="flight-open" onClick={(event) => onOpen(photos.indexOf(current), event.currentTarget)}>
            <span className="flight-title">{current.caption}</span><Maximize2 aria-hidden size={18} />
          </button>
          <p className="font-mono text-xs text-muted-foreground">{current.category} · {photos.indexOf(current) + 1}/{photos.length}</p>
        </div>
        <div role="group" aria-label={ui.photos} className="flight-marks">{photos.map((photo, index) => (
          <button key={photo.src} type="button" title={photo.caption} aria-label={photo.caption} aria-current={photo === current || undefined} onClick={() => flyTo(index)} />
        ))}</div>
      </div>
    </section>
  );
}
