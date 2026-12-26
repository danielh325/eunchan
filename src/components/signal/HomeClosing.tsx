import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import AssetImage from "@/components/AssetImage";
import { aboutAside, aboutWork, pages, site, ui } from "@/data/content";
import ContactEnding from "./ContactEnding";
import { useFlow } from "./useFlow";

export default function HomeClosing() {
  const flow = useFlow();
  return (
    <div id="closing" className="closing">
      <div className="closing-grid wrap grid gap-x-[--gutter] gap-y-14 py-[--section]">
        <section aria-labelledby="about-title" className="min-[1024px]:pr-14">
          <h2 id="about-title" className="section-title">{ui.about}</h2>
          <div className="mt-6 flex items-start gap-6">
            <AssetImage src={site.profilePhoto} alt={site.name} sizes="144px" className="aspect-[4/5] w-28 shrink-0 rounded-xl object-cover object-top md:w-36" />
            <div><p className="leading-relaxed text-supporting">{aboutWork}</p><p className="aside mt-3 text-xl text-foreground">{aboutAside}</p></div>
          </div>
        </section>
        <section aria-labelledby="explore-title">
          <h2 id="explore-title" className="section-title">{ui.exploreTitle}</h2>
          <ul className="mt-4">{pages.filter((page) => page.id !== "story").map((page) => (
            <li key={page.id}><Link to={page.path} onClick={(event) => flow(event, page.path)} className="directory-link"><span data-flow className="directory-title w-fit">{page.title}</span><span className="text-[15px] text-muted-foreground">{page.preview}</span><ArrowUpRight size={20} aria-hidden /></Link></li>
          ))}</ul>
        </section>
      </div>
      <ContactEnding />
    </div>
  );
}
