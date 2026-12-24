import PhotoFlight from "./PhotoFlight";
import Segmented from "./signal/Segmented";
import { useLite } from "./signal/lite";
import { useFilter } from "./signal/useFilter";
import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import AssetImage from "@/components/AssetImage";
import { galleryCategories, galleryPhotos, ui, type GalleryCategory } from "@/data/content";

type GalleryView = keyof typeof ui.galleryViews;
const views = (Object.keys(ui.galleryViews) as GalleryView[]).map((id) => ({ id, label: ui.galleryViews[id] }));

export default function GallerySection() {
  const [filter, setFilter] = useFilter<GalleryCategory>("category", galleryCategories, galleryCategories[0]);
  const { lite } = useLite();
  const [view, setView] = useFilter<GalleryView>("view", ["fly", "grid"], "fly");
  const [open, setOpen] = useState<number | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const shown = useMemo(() => filter === galleryCategories[0] ? galleryPhotos : galleryPhotos.filter((photo) => photo.category === filter), [filter]);
  const current = open === null ? undefined : shown[open];

  function move(direction: number) {
    setOpen((index) => index === null ? null : (index + direction + shown.length) % shown.length);
  }

  return (
    <>
      <div ref={bar} className="gallery-bar">
        <Segmented<GalleryCategory> label={ui.gallery} value={filter} onChange={(category) => { setFilter(category); bar.current?.scrollIntoView({ block: "start" }); }}
          options={galleryCategories.map((category) => ({ id: category, label: category, count: category === galleryCategories[0] ? galleryPhotos.length : galleryPhotos.filter((photo) => photo.category === category).length }))} />
        {!lite && <Segmented<GalleryView> label={ui.layout} value={view} onChange={setView} options={views} />}
      </div>
      {!lite && view === "fly"
        ? <PhotoFlight key={filter} photos={shown} onOpen={(index, from) => { opener.current = from; setOpen(index); }} />
        : <ul className="photo-wall">{shown.map((photo, index) => (
          <li key={photo.src}>
            <button type="button" onClick={(event) => { opener.current = event.currentTarget; setOpen(index); }}>
              <AssetImage src={photo.src} alt="" sizes="(min-width: 1024px) 300px, (min-width: 640px) 30vw, 46vw" className="h-auto w-full" />
              <span>{photo.caption}</span>
            </button>
          </li>
        ))}</ul>}
      <Dialog open={current !== undefined} onOpenChange={(visible) => { if (!visible) setOpen(null); }}>
        {current && <DialogContent
          aria-describedby={undefined}
          className="max-h-[94svh] w-[calc(100vw-2rem)] max-w-5xl overflow-y-auto rounded-md border-border bg-background p-4 pt-12 md:p-6 md:pt-12"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            opener.current?.focus();
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          <AssetImage src={current.src} alt={current.caption} sizes="(min-width: 1024px) 960px, calc(100vw - 64px)" loading="eager" className="mx-auto max-h-[66svh] w-auto rounded-sm object-contain" />
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
            <div aria-live="polite">
              <DialogTitle className="leading-snug">{current.caption}</DialogTitle>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{current.category} · {(open ?? 0) + 1}/{shown.length}</p>
            </div>
            {shown.length > 1 && <div className="flex shrink-0 gap-2">
              <Button type="button" size="icon" variant="outline" aria-label={ui.previousPhoto} onClick={() => move(-1)}><ChevronLeft aria-hidden /></Button>
              <Button type="button" size="icon" variant="outline" aria-label={ui.nextPhoto} onClick={() => move(1)}><ChevronRight aria-hidden /></Button>
            </div>}
          </div>
        </DialogContent>}
      </Dialog>
    </>
  );
}
