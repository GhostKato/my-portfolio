"use client";

import React from "react";
import type { ProjectItem } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";

interface ProjectBadgesProps {
  project: ProjectItem;
  size?: "sm" | "md";
}

export function ProjectBadges({ project, size = "sm" }: ProjectBadgesProps) {
  const { t } = useLocale();

  const isBackendOnly =
    project.categories.includes("backend") &&
    !project.categories.includes("fullstack") &&
    !project.categories.includes("frontend");

  const isFullstack =
    !isBackendOnly &&
    (Boolean(project.backendGithubUrl) ||
      project.categories.includes("fullstack"));

  const sizeClasses =
    size === "sm" ? "px-2.5 py-0.5 text-[11px]" : "px-3 py-1 text-xs";

  const baseClass = `inline-block rounded-md font-medium uppercase tracking-wider ${sizeClasses}`;

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
      {/* 1. Индивидуальный / Командный */}
      <span
        className={`${baseClass} bg-[#00B068]/15 text-[#00B068] dark:text-[#14C57C]`}
      >
        {
          t.projects.types[
            project.categories.includes("team") ? "team" : "individual"
          ]
        }
      </span>

      {/* 2. Вебсайт / Вебдодаток / Мобільний додаток */}
      <span
        className={`${baseClass} bg-black/5 dark:bg-white/10 text-[#292929] dark:text-[#F0F0F0]`}
      >
        {t.projects.appTypes[project.appType]}
      </span>

      {/* 3. Front / Front + Back / Back */}
      <span
        className={`${baseClass} ${
          isBackendOnly
            ? "bg-purple-500/15 text-purple-700 dark:text-purple-400"
            : isFullstack
              ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
              : "bg-sky-500/15 text-sky-700 dark:text-sky-400"
        }`}
      >
        {isBackendOnly
          ? t.projects.stackBadges.backend
          : isFullstack
            ? t.projects.stackBadges.fullstack
            : t.projects.stackBadges.frontend}
      </span>
    </div>
  );
}
