import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ui, type PageId } from "@/data/content";
import { useFlow } from "./useFlow";

type PageHandoffProps = { next: { id: PageId; path: string; title: string; preview: string } };

export default function PageHandoff({ next }: PageHandoffProps) {
  const flow = useFlow();
  return (
    <Link to={next.path} onClick={(event) => flow(event, next.path)} aria-label={`${ui.next} ${next.title}`} className="handoff print:hidden">
      <span className="wrap flex items-center justify-between gap-5">
        <span><span data-flow className="section-title block w-fit">{next.title}</span><span className="mt-1 block text-muted-foreground">{next.preview}</span></span>
        <ArrowUpRight aria-hidden size={36} strokeWidth={1.6} />
      </span>
    </Link>
  );
}
