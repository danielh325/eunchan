import { useState } from "react";
import StageSlot from "@/components/stage/StageSlot";
import type { ScanWindow, StageView } from "@/components/stage/stageStore";
import AssetImage from "@/components/AssetImage";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { presentations, publications, site, toBibtex, ui, type Publication } from "@/data/content";
import { useLite } from "./lite";
import Row from "./Row";
import Segmented from "./Segmented";
import { copyText, notify } from "./useCopyEmail";
import { useFilter } from "./useFilter";

const CLOSED = "none";
const keys = [...publications.map((paper) => paper.key), CLOSED];
const OPENING_SLICE = 54; // the level of the highlighted nodule
const windows = (Object.keys(ui.windows) as ScanWindow[]).map((id) => ({ id, label: ui.windows[id] }));

/** Papers about something other than chest or brain imaging bring their own object. */
const objects: Record<string, StageView> = { hwang2025hand: { kind: "hand" }, "ahri-tb-resistance": { kind: "helix" } };
const hints = { hand: ui.exhibitHint, helix: ui.helixHint, volume: ui.volumeHint };

function Authors({ authors }: { authors: string[] }) {
  return <p className="text-muted-foreground">{authors.map((author, index) => (
    <span key={author}>{index > 0 && ", "}{author === ui.authorCredit ? <strong className="font-semibold text-foreground">{site.name}</strong> : author}</span>
  ))}</p>;
}

function FirstPage({ image, title }: { image: string; title: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="paper-thumb" aria-label={`${ui.viewFirstPage} ${title}`}>
          <AssetImage src={image} alt="" sizes="140px" className="aspect-[3/4] w-full object-cover object-top" />
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[94svh] w-[calc(100vw-2rem)] max-w-4xl overflow-y-auto border-border bg-background p-4 pt-12 md:p-6 md:pt-12">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription className="sr-only">{ui.firstPage} {title}</DialogDescription>
        <AssetImage src={image} alt={`${ui.firstPage} ${title}`} loading="eager" sizes="(min-width: 768px) 840px, calc(100vw - 64px)" className="mx-auto w-full max-w-3xl rounded-sm" />
      </DialogContent>
    </Dialog>
  );
}

function Paper({ paper, open, onToggle }: { paper: Publication; open: boolean; onToggle: () => void }) {
  const venue = paper.status === "in-prep" ? ui.inPreparation : paper.venue;
  const source = [paper.series, paper.publisher, paper.note, paper.citedBy ? `${ui.citedBy} ${paper.citedBy}` : undefined].filter(Boolean).join(" · ");
  return (
    <Row id={paper.key} open={open} onToggle={onToggle} title={paper.title} sub={venue} end={paper.year ?? " "}>
      <div className="flex flex-col gap-5 sm:flex-row sm:gap-7">
        {paper.image && <FirstPage image={paper.image} title={paper.title} />}
        <div className="min-w-0 flex-1">
          {paper.results && <dl className="figures mb-4">{paper.results.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
          {paper.authors.length > 0 && <Authors authors={paper.authors} />}
          {source && <p className="text-muted-foreground">{source}</p>}
          {paper.summary && <p className="mt-3">{paper.summary}</p>}
          <div className="chips mt-4">
            {paper.links.map((link) => <a key={link.href} className="chip" href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}
            <button type="button" className="chip" onClick={async () => { if (await copyText(toBibtex(paper))) notify(ui.bibtexCopied); }}>{ui.bibtex}</button>
          </div>
        </div>
      </div>
    </Row>
  );
}

export default function ResearchSections() {
  const { lite } = useLite();
  const [open, setOpen] = useFilter("paper", keys, keys[0]);
  const [slice, setSlice] = useState(OPENING_SLICE);
  const [preset, setPreset] = useState<ScanWindow>("lung");
  const view: StageView = objects[open] ?? { kind: "volume", slice: slice / 100, window: preset };
  return (
    <div className={lite ? "" : "split"}>
      <section aria-label={ui.publications} className="split-list">
        <ol className="rows rows-papers">{publications.map((paper) => (
          <Paper key={paper.key} paper={paper} open={open === paper.key} onToggle={() => setOpen(open === paper.key ? CLOSED : paper.key)} />
        ))}</ol>
        <p className="mt-6 text-[15px] text-muted-foreground"><span className="capitalize text-foreground">{ui.presentations}</span> {presentations}</p>
      </section>
      {!lite && <aside className="split-stage">
        <StageSlot view={view} className="aspect-square w-full" />
        <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${view.kind === "volume" ? "" : "invisible"}`}>
          <label className="flex min-w-[11rem] flex-1 items-center gap-3 text-sm font-medium">{ui.slice}
            <input type="range" min={2} max={100} value={slice} onChange={(event) => setSlice(Number(event.target.value))} className="slider" />
          </label>
          <Segmented<ScanWindow> label={ui.window} options={windows} value={preset} onChange={setPreset} />
        </div>
        <p className="stage-hint">{hints[view.kind as keyof typeof hints]}</p>
      </aside>}
    </div>
  );
}
