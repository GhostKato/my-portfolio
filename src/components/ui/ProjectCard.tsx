"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";
import { ProjectBadges } from "@/components/ui/ProjectBadges";
import { ProjectLinks } from "@/components/ui/ProjectLinks";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { locale, t } = useLocale();

  return (
    <article className="group rounded-2xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5 hover:border-accent/50 transition-all overflow-hidden flex flex-col justify-between p-6">
      <div>
        <Link
          href={`/projects/${project.slug}`}
          className="relative h-52 sm:h-60 rounded-xl bg-gradient-to-br from-accent/20 to-bg-dark mb-6 overflow-hidden flex items-center justify-center"
        >
          <img
            src={project.imageTitle}
            alt={project.title}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 z-10"
          />
          <span className="font-display text-3xl sm:text-4xl uppercase tracking-wider opacity-40">
            {project.title}
          </span>
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-2">
          <Link href={`/projects/${project.slug}`}>
            <h3 className="text-2xl font-medium uppercase group-hover:text-accent dark:group-hover:text-accent-bright transition-colors">
              {project.title}
            </h3>
          </Link>

          <ProjectBadges project={project} size="sm" />
        </div>

        <div className="text-xs font-medium uppercase tracking-wider mb-4">
          <span className="text-accent dark:text-accent-bright">
            {t.projects.roleLabel}:
          </span>{" "}
          <span className="opacity-80">{project.role[locale]}</span>
        </div>

        <p className="text-sm font-normal opacity-80 leading-relaxed mb-5">
          {project.shortDescription[locale]}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs bg-bg-light dark:bg-bg-dark opacity-85"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="@container pt-4 border-t border-black/10 dark:border-white/10">
        <div className="flex flex-col items-center @[435px]:flex-row @[435px]:justify-between gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent dark:text-accent-bright hover:underline shrink-0"
          >
            {t.projects.viewCase}
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <ProjectLinks project={project} size="sm" />
        </div>
      </div>
    </article>
  );
}
