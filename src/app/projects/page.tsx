import type { Metadata } from "next";
import { getAllProjects } from "@/lib/mdx";
import { ProjectList } from "@/components/project-list";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Documented university projects, NLP sentiment analysis benchmarks, and software engineering case studies with source links.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-10 max-w-2xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">
          Evidence &amp; Artifacts
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Projects &amp; Case Studies
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Each project is documented as an engineering or research case study
          covering problem formulation, architecture, evaluation metrics, and
          direct links to GitHub repositories or Kaggle notebooks.
        </p>
      </header>

      <ProjectList projects={projects} />
    </div>
  );
}
