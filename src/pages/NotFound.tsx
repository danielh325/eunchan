import { Link } from "react-router-dom";
import StageSlot from "@/components/stage/StageSlot";
import { ui } from "@/data/content";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="wrap grid min-h-screen items-center gap-8 py-24 md:grid-cols-2">
      <div className="grid justify-items-start gap-5">
      <p className="hero-title" aria-hidden>{ui.missingCode}</p>
      <h1 className="section-title">{ui.notFound}</h1>
      <Link to="/" className="action action-primary">{ui.returnHome}</Link>
      </div>
      <StageSlot view={{ kind: "hand" }} className="h-[46svh] md:h-[78svh]" />
    </main>
  );
}
