import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ProjectFilters } from "@/components/ProjectFilters";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Graphics engines, path tracers, shaders, and systems projects by Keshav Singh.",
  alternates: { canonical: "/projects/" },
  openGraph: {
    title: "Projects — Keshav Singh",
    description:
      "Graphics engines, path tracers, shaders, and systems projects by Keshav Singh.",
    url: "/projects/",
  },
};

export default function ProjectsPage() {
  return (
    <div className="page">
      <PageIntro
        eyebrow="Work"
        title="Projects"
        intro="Renderers, shaders, path tracers, and the systems behind them."
      />
      <div className="wrap projects-section">
        <p className="projects-note muted">
          <span className="tag">No AI</span> marks projects built without AI
          assistance. <span className="tag tag--ai">AI</span> marks projects
          where AI/ML is part of the work.
        </p>
        <ProjectFilters projects={projects} />
      </div>
    </div>
  );
}
