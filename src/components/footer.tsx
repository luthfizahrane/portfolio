import Link from "next/link";
import { Mail, Award } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-foreground">{profile.name}</p>
          <p className="font-mono text-xs text-muted-foreground">
            {profile.role} · Built with Next.js &amp; deployed on Vercel.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <GitHubIcon className="h-4 w-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href={profile.social.kaggle}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kaggle"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Award className="h-4 w-4" />
            <span className="hidden sm:inline">Kaggle</span>
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <Link
            href="/contact"
            aria-label="Contact"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline">Contact</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
