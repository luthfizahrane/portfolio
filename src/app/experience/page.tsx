import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Briefcase,
  ExternalLink,
  FileText,
  GraduationCap,
  Users,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import {
  certifications,
  educationHistory,
  organisationalExperiences,
  publications,
  teachingExperiences,
  workExperiences,
} from "@/data/experience";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const metadata: Metadata = {
  title: "Experience & Academic",
  description:
    "Work experience, Laboratory Practicum Assistant teaching, University of Brawijaya education, organizational leadership, research, and certifications.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-10 max-w-2xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">
          Academic &amp; Background
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Experience &amp; Credentials
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          A structured record of my industry internships, Practicum Assistant
          coordination, education at University of Brawijaya, research, and
          verified certifications.
        </p>
      </header>

      <Tabs defaultValue="work">
        <TabsList>
          <TabsTrigger value="work">
            Work &amp; Org ({workExperiences.length + organisationalExperiences.length})
          </TabsTrigger>
          <TabsTrigger value="teaching">
            Teaching ({teachingExperiences.length})
          </TabsTrigger>
          <TabsTrigger value="research">
            Research ({publications.length})
          </TabsTrigger>
          <TabsTrigger value="certifications">
            Certifications ({certifications.length})
          </TabsTrigger>
          <TabsTrigger value="about">Education &amp; Skills</TabsTrigger>
        </TabsList>

        {/* Work & Organisational Experience */}
        <TabsContent value="work" className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight">
              Work &amp; Research Experience
            </h2>
            <div className="space-y-4">
              {workExperiences.map((item) => (
                <Card key={item.id}>
                  <CardHeader className="pb-3">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-primary" />
                        <Badge variant="default" className="font-mono text-[11px]">
                          {item.type}
                        </Badge>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {item.period} · {item.location}
                      </span>
                    </div>
                    <CardTitle className="text-lg">{item.role}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {item.organization}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground">
                      {item.highlights.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <Badge key={tag} variant="mono">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      {item.artifactUrl && (
                        <a
                          href={item.artifactUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          View Module (PDF)
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight">
              Organisational Experience
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {organisationalExperiences.map((org) => (
                <Card key={org.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-primary">
                        <Users className="h-4 w-4" />
                        <span className="font-mono text-xs">{org.period}</span>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {org.location}
                      </span>
                    </div>
                    <CardTitle className="text-base">{org.role}</CardTitle>
                    <CardDescription className="text-xs">
                      {org.organization}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {org.highlights.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Teaching Experience */}
        <TabsContent value="teaching" className="space-y-5">
          {teachingExperiences.map((item) => (
            <Card key={item.id}>
              <CardHeader className="pb-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    <span className="font-mono text-xs text-primary">
                      {item.role}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                    <span>{item.period}</span>
                    <span>·</span>
                    <span>{item.cohortSize}</span>
                  </div>
                </div>
                <CardTitle className="text-lg">{item.course}</CardTitle>
                <p className="text-xs text-muted-foreground">
                  {item.institution}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.topics.map((topic) => (
                      <Badge key={topic} variant="mono">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                  {item.materialUrl &&
                    (item.materialUrl.startsWith("/") ? (
                      <Link
                        href={item.materialUrl}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        View Artifacts
                      </Link>
                    ) : (
                      <a
                        href={item.materialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        Lab Modules
                      </a>
                    ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Research & Publications */}
        <TabsContent value="research" className="space-y-5">
          {publications.map((pub) => (
            <Card key={pub.id}>
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="default" className="font-mono text-[11px]">
                    {pub.status}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {pub.year}
                  </span>
                </div>
                <CardTitle className="text-lg">{pub.title}</CardTitle>
                <CardDescription className="text-xs">
                  {pub.authors} ·{" "}
                  <span className="italic">{pub.venue}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pub.abstract}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {pub.tags.map((tag) => (
                      <Badge key={tag} variant="mono">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    {pub.paperUrl && (
                      <a
                        href={pub.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        PDF / Paper
                      </a>
                    )}
                    {pub.codeUrl && (
                      <a
                        href={pub.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-muted-foreground hover:text-foreground"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Certifications */}
        <TabsContent value="certifications">
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((cert) => (
              <Card key={cert.id} className="flex flex-col justify-between">
                <CardHeader className="pb-3">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="font-mono text-[11px]">
                      {cert.category}
                    </Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      {cert.date}
                    </span>
                  </div>
                  <CardTitle className="text-base">{cert.title}</CardTitle>
                  <CardDescription className="flex items-center gap-1.5 text-xs">
                    <Award className="h-3.5 w-3.5 text-primary" />
                    {cert.issuer}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between gap-2 border-t border-border/60 pt-3">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {cert.credentialId ? `ID: ${cert.credentialId}` : "Certified"}
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                    >
                      Verify
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Education, About & Skills */}
        <TabsContent value="about" className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight">About Me</h2>
            <div className="space-y-3">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-muted-foreground sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight">Education</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {educationHistory.map((edu) => (
                <Card key={edu.id}>
                  <CardHeader className="pb-3">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-primary">
                        <BookOpen className="h-4 w-4" />
                        <span className="font-mono text-xs">{edu.period}</span>
                      </div>
                      <Badge variant="mono">GPA {edu.gpa}</Badge>
                    </div>
                    <CardTitle className="text-base">{edu.degree}</CardTitle>
                    <CardDescription className="text-xs">
                      {edu.institution} · {edu.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {edu.highlights.map((highlight, idx) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight">
              Technical Stack
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {profile.skillGroups.map((group) => (
                <Card key={group.category}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold">
                      {group.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <Badge key={skill} variant="mono">
                        {skill}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
