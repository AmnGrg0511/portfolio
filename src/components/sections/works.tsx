"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { Section } from "@/components/section";
import { GithubIcon } from "@/components/brand-icons";
import { BrandMark } from "@/components/simple-icon";
import { projects, type Project } from "@/content/projects";
import { item } from "@/lib/motion";
import { cn } from "@/lib/cn";
import gphLogo from "@/assets/gph.png";
import graceLogo from "@/assets/grace.png";

const statusStyles: Record<NonNullable<Project["status"]>, string> = {
  live: "text-accent",
  building: "text-foreground",
  planned: "text-muted",
};

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// project tech → brand icon slug for the tech tags
const techSlugs: Record<string, string> = {
  Rust: "rust",
  TypeScript: "typescript",
  "Next.js 16": "nextdotjs",
  "Next.js": "nextdotjs",
  "Tailwind v4": "tailwindcss",
  "VS Code": "vscode",
  SQLite: "sqlite",
  "React Native": "react",
  Expo: "expo",
  Shell: "gnubash",
};

const projectLogos = { gph: gphLogo, grace: graceLogo } as const;

export function Works() {
  return (
    <Section id="works" index={2} title="works">
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <motion.article
            key={project.name}
            variants={item}
            className={cn(
              "relative flex flex-col rounded-lg border bg-card p-6 transition-colors",
              project.featured ? "border-accent/40 hover:border-accent" : "border-border hover:border-accent"
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                {/* real project logos only — others aren't built yet */}
                {project.logo && (
                  <Image
                    src={projectLogos[project.logo]}
                    alt={project.name}
                    width={32}
                    height={32}
                    className="shrink-0 rounded-md object-contain"
                  />
                )}
                <h3 className="truncate font-semibold">
                  {/* stretched link: covers the whole card; icon anchors sit
                      above it (z-20) so they remain individually clickable */}
                  <Link
                    href={`/works/${slugify(project.name)}`}
                    className="after:absolute after:inset-0 after:z-10 after:rounded-lg after:content-[''] transition-colors hover:text-accent"
                  >
                    {project.name}
                  </Link>
                </h3>
              </div>
              <div className="relative z-20 flex shrink-0 items-center gap-2.5">
                {project.status && (
                  <span
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-widest",
                      statusStyles[project.status]
                    )}
                  >
                    {project.status}
                  </span>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} live site`}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} on GitHub`}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    <GithubIcon size={16} />
                  </a>
                )}
              </div>
            </div>
            {project.tagline && (
              <p className="mt-1 font-mono text-xs text-accent">{project.tagline}</p>
            )}
            {project.description && (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
            )}
            {project.tech && project.tech.length > 0 && (
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                {project.tech.map((t) => {
                  const slug = techSlugs[t];
                  return (
                    <span
                      key={t}
                      className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted"
                    >
                      <BrandMark slug={slug} label={t} size={11} />
                      {t}
                    </span>
                  );
                })}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
