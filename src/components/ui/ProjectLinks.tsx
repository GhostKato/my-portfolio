"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";
import { GithubIcon } from "@/components/ui/BrandIcons";

interface ProjectLinksProps {
  project: ProjectItem;
  size?: "sm" | "md";
}

export function ProjectLinks({ project, size = "sm" }: ProjectLinksProps) {
  const { locale, t } = useLocale();

  const isSmall = size === "sm";
  const btnClass = isSmall
    ? "inline-flex items-center justify-center gap-1.5 h-8 px-3 rounded-lg text-xs leading-none"
    : "inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-medium leading-none";
  const iconClass = isSmall ? "w-3.5 h-3.5 shrink-0" : "w-4 h-4 shrink-0";
  const repoBgClass = isSmall
    ? "bg-[#F0F0F0] dark:bg-[#1E2023] hover:text-[#00B068] transition-colors"
    : "bg-[#E4E5E6] dark:bg-[#2A2D32] hover:text-[#00B068] transition-colors";

  const frontendLabel = project.backendGithubUrl
    ? isSmall
      ? "Frontend"
      : locale === "en"
        ? "Frontend GitHub"
        : "GitHub (Клієнт)"
    : t.projects.sourceCode;

  const backendLabel = isSmall
    ? "Backend"
    : locale === "en"
      ? "Backend GitHub"
      : "GitHub (Сервер)";

  return (
    <div
      className={`flex flex-wrap items-center ${isSmall ? "gap-2" : "gap-4"}`}
    >
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
        className={`${btnClass} ${repoBgClass}`}
      >
        <GithubIcon className={iconClass} />
        <span>{frontendLabel}</span>
      </a>

      {project.backendGithubUrl && (
        <a
          href={project.backendGithubUrl}
          target="_blank"
          rel="noreferrer"
          className={`${btnClass} ${repoBgClass}`}
        >
          <GithubIcon className={iconClass} />
          <span>{backendLabel}</span>
        </a>
      )}

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className={`${btnClass} bg-[#00B068] text-white hover:bg-[#009156] transition-colors`}
        >
          <ExternalLink className={iconClass} />
          <span>{t.projects.liveDemo}</span>
        </a>
      )}
    </div>
  );
}
