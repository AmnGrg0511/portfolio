import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { projects, type Project } from "@/content/projects";
import graceLogo from "@/assets/grace.png";
import gphLogo from "@/assets/gph.png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: slugify(p.name) }));
}

export function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export async function generateMetadata({
  params,
}: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const project = findProject(slug);
  return {
    title: project ? `${project.name} — Aman Garg` : "Project — Aman Garg",
    description: project?.description ?? project?.tagline,
  };
}

function findProject(slug: string) {
  return projects.find((p) => slugify(p.name) === slug);
}

const projectLogos = { gph: gphLogo, grace: graceLogo } as const;

const statusCopy: Record<NonNullable<Project["status"]>, string> = {
  live: "live",
  building: "building",
  planned: "planned",
};

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) notFound();

  return (
    <main className="relative z-10 mx-auto w-full max-w-3xl px-6 py-16 sm:px-10 sm:py-24">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={14} /> back
        </Link>

        <div className="mt-10 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            {project.logo && (
              <Image
                src={projectLogos[project.logo]}
                alt={project.name}
                width={56}
                height={56}
                className="rounded-lg object-contain"
              />
            )}
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {project.name}
            </h1>
          </div>
          {project.status && (
            <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-accent">
              {statusCopy[project.status]}
            </span>
          )}
        </div>
        {project.tagline && (
          <p className="mt-2 font-mono text-sm text-accent">{project.tagline}</p>
        )}

        {project.description ? (
          <p className="mt-8 max-w-2xl leading-relaxed text-muted">
            {project.description}
          </p>
        ) : (
          <p className="mt-8 font-mono text-xs text-muted">
            {"// case study pending — details land here after review"}
          </p>
        )}

        {project.tech && project.tech.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {(project.repoUrl || project.liveUrl) && (
          <div className="mt-10 flex flex-wrap items-center gap-4">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-accent px-5 py-2.5 font-mono text-sm text-accent transition-colors hover:bg-accent-soft"
              >
                <GithubIcon size={15} /> source
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <ExternalLink size={15} /> live
              </a>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
