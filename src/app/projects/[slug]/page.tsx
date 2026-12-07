import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  FileText,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/mdx";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </div>

      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <Badge variant="default" className="font-mono">
            {project.category}
          </Badge>
          <span className="inline-flex items-center gap-1 font-mono">
            <Calendar className="h-3.5 w-3.5" />
            {project.date}
          </span>
          <span className="inline-flex items-center gap-1 font-mono">
            <Clock className="h-3.5 w-3.5" />
            {project.readingTime}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {project.title}
        </h1>

        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {project.summary}
        </p>

        {(project.role || project.context) && (
          <div className="grid gap-3 rounded-lg border border-border bg-card p-4 text-sm sm:grid-cols-2">
            {project.role && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Role
                </p>
                <p className="mt-0.5 font-medium text-foreground">
                  {project.role}
                </p>
              </div>
            )}
            {project.context && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Context
                </p>
                <p className="mt-0.5 font-medium text-foreground">
                  {project.context}
                </p>
              </div>
            )}
          </div>
        )}

        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-border bg-card px-4 py-3"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "default", size: "sm" })}
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub Repository
            </a>
          )}
          {project.kaggleUrl && (
            <a
              href={project.kaggleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <ExternalLink className="h-4 w-4" />
              Kaggle Notebook
            </a>
          )}
          {project.paperUrl && (
            <a
              href={project.paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <FileText className="h-4 w-4" />
              Technical Paper
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <ExternalLink className="h-4 w-4" />
              External Link
            </a>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="mono">
              {tag}
            </Badge>
          ))}
        </div>
      </header>

      <Separator className="my-8" />

      <div className="prose prose-zinc max-w-none dark:prose-invert prose-headings:scroll-mt-20 prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-pre:border prose-pre:border-border prose-pre:bg-card prose-code:font-mono prose-th:font-mono prose-th:text-xs">
        <MDXRemote
          source={project.content}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
            },
          }}
        />
      </div>

      <Separator className="my-10" />

      <footer className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/projects"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Projects
        </Link>
        <Link
          href="/contact"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          Questions about this project? Get in touch →
        </Link>
      </footer>
    </article>
  );
}
