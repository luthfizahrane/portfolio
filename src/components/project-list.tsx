"use client";

import * as React from "react";
import { Search } from "lucide-react";
import type { ProjectCategory, ProjectSummary } from "@/lib/mdx";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { ProjectCard } from "@/components/project-card";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Teaching & EdTech",
  "ML / NLP",
  "Software Engineering",
  "Data & Research",
];

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
  const [selectedCategory, setSelectedCategory] = React.useState<
    "All" | ProjectCategory
  >("All");
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      const searchable = [
        project.title,
        project.summary,
        project.category,
        ...project.tags,
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(normalized);
    });
  }, [projects, selectedCategory, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tags..."
            aria-label="Search projects"
            className="pl-8 text-xs"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <p className="text-sm font-medium text-foreground">
            No matching projects found
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Try clearing your search query or selecting another category.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
