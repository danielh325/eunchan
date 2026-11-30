import { ArrowUpRight, Award, Boxes, Briefcase, Images, Microscope } from "lucide-react";
import { Link } from "react-router-dom";
import { about, pages, site, ui } from "@/data/content";
import ExploreArt from "./ExploreArt";
import { RecordHeading, Toolkit } from "./RecordSections";
import { ContactRow } from "./Story";
import SiteFooter from "./SiteFooter";
import AssetImage from "@/components/AssetImage";

const exploreIcons = { work: Briefcase, research: Microscope, projects: Boxes, awards: Award, gallery: Images };

export default function HomeClosing() {
  return (
    <>
      <div id="closing" className="hero-scrim relative mx-auto max-w-[1180px] px-5 md:px-10">
        <section className="record-section border-t border-border">
          <RecordHeading kicker={site.name} title={ui.about} />
          <div className="mt-5 flex items-start gap-5">
            <AssetImage src={site.profilePhoto} alt={site.name} loading="lazy" sizes="96px" className="hidden h-28 w-24 shrink-0 rounded-md object-cover object-top sm:block" />
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{about}</p>
          </div>
          <div className="mt-7"><ContactRow /></div>
        </section>
        <section aria-labelledby="explore-title" className="py-24">
          <div className="mb-10">
            <p className="mb-3 font-mono text-sm uppercase text-kicker">{ui.exploreKicker}</p>
            <h2 id="explore-title" className="font-sans text-3xl md:text-4xl">{ui.exploreTitle}</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
            {pages.map((page) => {
              if (page.id === "story") return null;
              const Icon = exploreIcons[page.id];
              const firstRow = page.id === "work" || page.id === "research";
              const span = page.id === "work" ? "md:col-span-2 lg:col-span-3" : firstRow ? "lg:col-span-3" : "lg:col-span-2";
              return (
                <Link
                  key={page.id}
                  to={page.path}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-6 transition-[background-color,border-color] duration-150 hover:border-button-primary-border hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none ${span} ${firstRow ? "min-h-[200px]" : "min-h-[180px]"}`}
                >
                  <ExploreArt page={page.id} />
                  <div className="relative z-10 flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-elevated">
                      <Icon size={22} strokeWidth={1.5} className="text-signal" aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={18} className="text-muted-foreground transition-[color,transform] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none" aria-hidden="true" />
                  </div>
                  <div className="relative z-10 mt-10 max-w-[90%]">
                    <h3 className="font-sans text-2xl leading-tight text-foreground">{page.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{page.preview}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
        <Toolkit />
      </div>
      <SiteFooter next={pages.find((page) => page.id === "work")} />
    </>
  );
}
