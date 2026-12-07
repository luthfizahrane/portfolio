import Link from "next/link";
import {
  ArrowRight,
  Award,
  Code2,
  Cpu,
  FileDown,
  GraduationCap,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import { teachingExperiences, publications } from "@/data/experience";
import { getFeaturedProjects } from "@/lib/mdx";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ProjectCard } from "@/components/project-card";

const capabilities = [
  {
    icon: Cpu,
    title: "Machine Learning & NLP",
    description:
      "Text classification, Indonesian social media sentiment analysis, domain normalization, and reproducible model benchmarking with PyTorch & Scikit-learn.",
  },
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Full-stack TypeScript & Next.js web applications, clean REST APIs, containerized execution pipelines, and tested codebase architecture.",
  },
  {
    icon: GraduationCap,
    title: "Academic Mentoring",
    description:
      "Practicum Assistant guiding undergraduate cohorts across Algorithms, Web Engineering, and Applied Machine Learning with structured lab modules.",
  },
];

export default function HomePage() {
  const featuredProjects = getFeaturedProjects(3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero Section */}
      <section className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="font-mono">{profile.availability}</span>
        </div>

        <div className="max-w-3xl space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
            {profile.headline}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.subheadline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/projects"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            Explore Case Studies
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            <FileDown className="h-4 w-4" />
            Download CV
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-muted-foreground">
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={profile.social.kaggle}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Award className="h-4 w-4" />
            Kaggle
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </section>

      <Separator className="my-12 sm:my-16" />

      {/* Core Focus */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-wider text-primary">
            Focus Areas
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">
            Engineering &amp; Research Pillars
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="bg-card/60">
                <CardHeader>
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      <Separator className="my-12 sm:my-16" />

      {/* Featured Case Studies */}
      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-primary">
              Selected Evidence
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">
              Featured Case Studies
            </h2>
          </div>
          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "self-start sm:self-auto"
            )}
          >
            View all projects
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <Separator className="my-12 sm:my-16" />

      {/* Academic & Teaching Snapshot */}
      <section className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between">
              <Badge variant="default" className="font-mono text-[11px]">
                Teaching Experience
              </Badge>
              <span className="font-mono text-xs text-muted-foreground">
                {teachingExperiences.length} Lab Courses
              </span>
            </div>
            <CardTitle className="text-lg">
              {teachingExperiences[0]?.course}
            </CardTitle>
            <CardDescription>
              {teachingExperiences[0]?.role} · {teachingExperiences[0]?.period}.{" "}
              {teachingExperiences[0]?.description}
            </CardDescription>
            <div className="pt-1">
              <Link
                href="/experience"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
              >
                Explore full academic profile
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="font-mono text-[11px]">
                Research &amp; Writing
              </Badge>
              <span className="font-mono text-xs text-muted-foreground">
                {publications.length} Papers / Reports
              </span>
            </div>
            <CardTitle className="text-lg">{publications[0]?.title}</CardTitle>
            <CardDescription>{publications[0]?.abstract}</CardDescription>
            <div className="pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
              >
                Get in touch or verify credentials
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardHeader>
        </Card>
      </section>
    </div>
  );
}
