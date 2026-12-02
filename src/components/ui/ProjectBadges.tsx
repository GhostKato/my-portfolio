"use client";

import React from "react";
import type {
  ProjectCollaborationType,
  ProjectItem,
  ProjectStackType,
  ProjectType,
} from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";

interface ProjectBadgesProps {
  project: ProjectItem;
  size?: "sm" | "md";
}

const COLLABORATION_STYLES: Record<ProjectCollaborationType, string> = {
  team: "bg-purple-500/15 text-purple-700 border-purple-500/25 dark:text-purple-300 dark:border-purple-400/20",
  individual:
    "bg-amber-500/15 text-amber-700 border-amber-500/25 dark:text-amber-300 dark:border-amber-400/20",
};

const PROJECT_TYPE_STYLES: Record<ProjectType, string> = {
  website:
    "bg-zinc-500/10 text-zinc-700 border-zinc-500/20 dark:bg-white/5 dark:text-zinc-300 dark:border-white/10",
  webapp:
    "bg-cyan-500/15 text-cyan-700 border-cyan-500/25 dark:text-cyan-300 dark:border-cyan-400/20",
  mobileapp:
    "bg-pink-500/15 text-pink-700 border-pink-500/25 dark:text-pink-300 dark:border-pink-400/20",
};

const STACK_TYPE_STYLES: Record<ProjectStackType, string> = {
  backend:
    "bg-orange-500/15 text-orange-700 border-orange-500/25 dark:text-orange-300 dark:border-orange-400/20",
  fullstack:
    "bg-rose-500/15 text-rose-700 border-rose-500/25 dark:text-rose-300 dark:border-rose-400/20",
  frontend:
    "bg-blue-500/15 text-blue-700 border-blue-500/25 dark:text-blue-300 dark:border-blue-400/20",
};

export function ProjectBadges({ project, size = "sm" }: ProjectBadgesProps) {
  const { t } = useLocale();

  const sizeClasses =
    size === "sm" ? "h-6 px-2.5 text-[11px]" : "h-7 px-3 text-xs";

  const baseClass = `inline-flex items-center justify-center rounded-md border font-medium uppercase tracking-wider leading-none ${sizeClasses}`;

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
      {/* 1. Формат работы */}
      <span
        className={`${baseClass} ${COLLABORATION_STYLES[project.collaborationType]}`}
      >
        {t.projects.types[project.collaborationType]}
      </span>

      {/* 2. Тип продукта */}
      <span
        className={`${baseClass} ${PROJECT_TYPE_STYLES[project.projectType]}`}
      >
        {t.projects.appTypes[project.projectType]}
      </span>

      {/* 3. Архитектура */}
      <span className={`${baseClass} ${STACK_TYPE_STYLES[project.stackType]}`}>
        {t.projects.stackBadges[project.stackType]}
      </span>
    </div>
  );
}
