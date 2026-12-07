import Link from "next/link";
import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import type { ProjectSummary } from "@/lib/mdx";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <Card className="group flex h-full flex-col justify-between transition-colors hover:border-primary/40">
      <div>
        <CardHeader className="pb-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <Badge variant="default" className="font-mono text-[11px]">
              {project.category}
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              {project.date.slice(0, 7)}
            </span>
          </div>
          <CardTitle className="text-lg">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-start gap-1.5 text-foreground transition-colors group-hover:text-primary"
            >
              <span>{project.title}</span>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          </CardTitle>
          <CardDescription className="mt-1.5">{project.summary}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {project.metrics && project.metrics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.metrics.slice(0, 3).map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-md border border-border bg-background px-2.5 py-1"
                >
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {metric.label}:{" "}
                  </span>
                  <span className="font-mono text-xs font-semibold text-foreground">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 5).map((tag) => (
              <Badge key={tag} variant="mono">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </div>

      <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
        >
          <BookOpen className="h-3.5 w-3.5" />
          Read Case Study
        </Link>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}
          {project.kaggleUrl && (
            <a
              href={project.kaggleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Kaggle
            </a>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
