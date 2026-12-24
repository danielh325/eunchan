import { useState } from "react";
import AssetImage from "@/components/AssetImage";
import StageSlot from "@/components/stage/StageSlot";
import { chapters, type Chapter } from "@/data/content";
import Hero from "./Hero";

function ChapterPanel({ chapter }: { chapter: Chapter }) {
  return (
    <section aria-labelledby={`ch-${chapter.id}`} className="chapter">
      <div className="chapter-copy">
        <p className="aside text-kicker">{chapter.kicker}</p>
        <h2 id={`ch-${chapter.id}`} className="chapter-title">{chapter.heading}</h2>
        <div className="mt-5 max-w-[46ch] space-y-3 text-[17px] leading-relaxed text-supporting">{chapter.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        {chapter.metrics.length > 0 && <dl className="figures mt-6">{chapter.metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>}
        {chapter.thumbs && <div className="mt-6 flex gap-2.5">{chapter.thumbs.map((thumb) => (
          <AssetImage key={thumb.alt} src={thumb.src} alt={thumb.alt} sizes="128px" className="h-20 w-24 rounded-lg object-cover md:h-24 md:w-32" />
        ))}</div>}
        {chapter.links && <div className="chips mt-5">{chapter.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="chip">{link.label}</a>)}</div>}
      </div>
    </section>
  );
}

export default function Story() {
  const [gripped, setGripped] = useState(false);
  const grip = () => setGripped((closed) => !closed);
  const [first, ...rest] = chapters;
  return (
    <div id="story" className="relative">
      <StageSlot view={{ kind: "story", gripped, onGrip: grip }} className="story-grab" />
      <section aria-labelledby={`ch-${first.id}`} className="chapter chapter-hero"><Hero gripped={gripped} onGrip={grip} /></section>
      {rest.map((chapter) => <ChapterPanel key={chapter.id} chapter={chapter} />)}
    </div>
  );
}
