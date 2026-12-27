import { Link, useNavigate, useParams } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import ProjectDetails from "@/components/signal/ProjectDetails";
import SiteFooter from "@/components/signal/SiteFooter";
import { projectPath, projects, ui } from "@/data/content";
import NotFound from "./NotFound";

const count = projects.length;

/** One project at its own address, so search engines and shared links reach it directly. */
export default function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const index = projects.findIndex((project) => projectPath(project) === `/projects/${id}`);
  if (index < 0) return <NotFound />;
  return (
    <div className="min-h-screen">
      <main id="main-content" tabIndex={-1} className="wrap pb-20 pt-28 md:pb-24">
        <Link to="/projects" className="text-link inline-flex items-center gap-1"><ChevronLeft aria-hidden size={18} />{ui.allProjects}</Link>
        <article className="project-dialog project-page">
          <ProjectDetails project={projects[index]} position={`${index + 1} / ${count}`} onStep={(by) => navigate(projectPath(projects[(index + by + count) % count]))} page />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
