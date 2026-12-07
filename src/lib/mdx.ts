import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ProjectCategory =
  | "ML / NLP"
  | "Software Engineering"
  | "Data & Research"
  | "Teaching & EdTech";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectFrontmatter {
  title: string;
  summary: string;
  date: string;
  category: ProjectCategory;
  tags: string[];
  featured?: boolean;
  role?: string;
  context?: string;
  metrics?: ProjectMetric[];
  githubUrl?: string;
  kaggleUrl?: string;
  paperUrl?: string;
  demoUrl?: string;
}

export interface ProjectSummary extends ProjectFrontmatter {
  slug: string;
  readingTime: string;
}

export interface ProjectDetail extends ProjectSummary {
  content: string;
}

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

function estimateReadingTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function getAllProjectSlugs(): string[] {
  if (!fs.existsSync(PROJECTS_DIR)) {
    return [];
  }
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getProjectBySlug(slug: string): ProjectDetail | null {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  const fullPath = path.join(PROJECTS_DIR, `${safeSlug}.mdx`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = data as ProjectFrontmatter;

  return {
    slug: safeSlug,
    title: frontmatter.title,
    summary: frontmatter.summary,
    date: frontmatter.date,
    category: frontmatter.category,
    tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
    featured: Boolean(frontmatter.featured),
    role: frontmatter.role,
    context: frontmatter.context,
    metrics: Array.isArray(frontmatter.metrics) ? frontmatter.metrics : [],
    githubUrl: frontmatter.githubUrl,
    kaggleUrl: frontmatter.kaggleUrl,
    paperUrl: frontmatter.paperUrl,
    demoUrl: frontmatter.demoUrl,
    readingTime: estimateReadingTime(content),
    content,
  };
}

export function getAllProjects(): ProjectSummary[] {
  const slugs = getAllProjectSlugs();
  const projects: ProjectSummary[] = slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is ProjectDetail => item !== null)
    .map((detail) => ({
      slug: detail.slug,
      title: detail.title,
      summary: detail.summary,
      date: detail.date,
      category: detail.category,
      tags: detail.tags,
      featured: detail.featured,
      role: detail.role,
      context: detail.context,
      metrics: detail.metrics,
      githubUrl: detail.githubUrl,
      kaggleUrl: detail.kaggleUrl,
      paperUrl: detail.paperUrl,
      demoUrl: detail.demoUrl,
      readingTime: detail.readingTime,
    }));

  return projects.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getFeaturedProjects(limit = 3): ProjectSummary[] {
  const all = getAllProjects();
  const featured = all.filter((project) => project.featured);
  return (featured.length > 0 ? featured : all).slice(0, limit);
}
