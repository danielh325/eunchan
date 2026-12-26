import { Plus } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  id: string; open: boolean; onToggle: () => void;
  lead?: ReactNode; title: ReactNode; sub?: ReactNode; note?: ReactNode; end?: ReactNode;
  dim?: boolean; children?: ReactNode;
};

/** One scannable line that opens in place. Without children it is plain text. */
export default function Row({ id, open, onToggle, lead, title, sub, note, end, dim, children }: Props) {
  const line = <>
    {lead}
    <span className="row-main"><span className="row-title">{title}</span>{sub && <span className="row-sub">{sub}</span>}</span>
    {note && <span className="row-note">{note}</span>}
    {end && <span className="row-end meta">{end}</span>}
  </>;
  if (!children) return <li className="row" data-dim={dim || undefined}><h3 className="row-head">{line}</h3></li>;
  return (
    <li className="row" id={id} data-open={open || undefined} data-dim={dim || undefined}>
      <h3><button type="button" className="row-head" aria-expanded={open} aria-controls={`${id}-body`} onClick={onToggle}>
        {line}<Plus aria-hidden className="row-plus" size={18} />
      </button></h3>
      <div id={`${id}-body`} className="row-body"><div><div className="row-inner">{children}</div></div></div>
    </li>
  );
}
