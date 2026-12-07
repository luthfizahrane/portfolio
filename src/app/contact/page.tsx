import type { Metadata } from "next";
import {
  Award,
  ExternalLink,
  FileDown,
  GraduationCap,
  Mail,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CopyEmailButton } from "@/components/copy-email-button";

export const metadata: Metadata = {
  title: "Contact & Links",
  description:
    "Direct contact information, downloadable CV PDF, and links to GitHub, Kaggle, LinkedIn, and academic profiles.",
};

export default function ContactPage() {
  const socialLinks = [
    {
      name: "GitHub",
      description: "Source code, coursework repositories, and lab starter kits",
      href: profile.social.github,
      icon: GitHubIcon,
    },
    {
      name: "Kaggle",
      description: "Executable ML notebooks, datasets, and benchmarks",
      href: profile.social.kaggle,
      icon: Award,
    },
    {
      name: "LinkedIn",
      description: "Professional timeline, education, and networking",
      href: profile.social.linkedin,
      icon: LinkedInIcon,
    },
    ...(profile.social.scholar
      ? [
          {
            name: "Google Scholar",
            description: "Research papers and technical reports",
            href: profile.social.scholar,
            icon: GraduationCap,
          },
        ]
      : []),
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-10 max-w-2xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">
          Connect
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Contact &amp; Profiles
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          {profile.availability}. Feel free to reach out by email or review my
          repositories, notebooks, and downloadable CV below.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="mb-1 flex items-center gap-2 text-primary">
              <Mail className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-wider">
                Direct Email
              </span>
            </div>
            <CardTitle className="font-mono text-base">
              {profile.email}
            </CardTitle>
            <CardDescription>
              Fastest way to reach me for internships, engineering roles, or
              research collaboration.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              className={buttonVariants({ variant: "default", size: "sm" })}
            >
              Send Email
            </a>
            <CopyEmailButton email={profile.email} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mb-1 flex items-center gap-2 text-primary">
              <FileDown className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-wider">
                Curriculum Vitae
              </span>
            </div>
            <CardTitle className="text-base">
              Download Full Resume (PDF)
            </CardTitle>
            <CardDescription>
              One-page summary covering education, practicum assistant roles,
              NLP projects, and technical skills.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-2.5">
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className={buttonVariants({ variant: "default", size: "sm" })}
            >
              <FileDown className="h-4 w-4" />
              Download CV.pdf
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Open in Tab
            </a>
          </CardContent>
        </Card>
      </div>

      <section className="mt-10 space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">
          Engineering &amp; Research Profiles
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <Card className="h-full transition-colors group-hover:border-primary/40">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-foreground group-hover:text-primary">
                          <Icon className="h-4 w-4" />
                        </div>
                        <CardTitle className="text-base">{item.name}</CardTitle>
                      </div>
                      <ExternalLink className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                    </div>
                    <CardDescription className="pt-1 text-xs">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
