import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import AssetImage from "@/components/AssetImage";
import { aboutAside, aboutWork, pages, site, ui } from "@/data/content";
import ContactEnding from "./ContactEnding";

export default function HomeClosing() {
  return (
    <div id="closing" className="closing">
      <div className="wrap grid gap-12 py-16 min-[1024px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] min-[1024px]:gap-20 md:py-20">
        <section aria-labelledby="about-title">
          <h2 id="about-title" className="section-title">{ui.about}</h2>
          <div className="mt-6 flex items-start gap-6">
            <AssetImage src={site.profilePhoto} alt={site.name} sizes="144px" className="aspect-[4/5] w-28 shrink-0 rounded-xl object-cover object-top md:w-36" />
            <div><p className="leading-relaxed text-supporting">{aboutWork}</p><p className="aside mt-3 text-xl text-foreground">{aboutAside}</p></div>
          </div>
        </section>
        <section aria-labelledby="explore-title">
          <h2 id="explore-title" className="section-title">{ui.exploreTitle}</h2>
          <ul className="mt-4">{pages.filter((page) => page.id !== "story").map((page) => (
            <li key={page.id}><Link to={page.path} className="directory-link"><span className="directory-title">{page.title}</span><span className="text-[15px] text-muted-foreground">{page.preview}</span><ArrowUpRight size={20} aria-hidden /></Link></li>
          ))}</ul>
        </section>
      </div>
      <ContactEnding />
    </div>
  );
}
