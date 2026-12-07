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
  team: "bg-badge-team/15 text-badge-team-light border-badge-team/25 dark:text-badge-team-dark dark:border-badge-team-dark/20",
  individual:
    "bg-badge-individual/15 text-badge-individual-light border-badge-individual/25 dark:text-badge-individual-dark dark:border-badge-individual-dark/20",
};

const PROJECT_TYPE_STYLES: Record<ProjectType, string> = {
  website:
    "bg-badge-website/10 text-badge-website-light border-badge-website/20 dark:bg-white/5 dark:text-badge-website-dark dark:border-white/10",
  webapp:
    "bg-badge-webapp/15 text-badge-webapp-light border-badge-webapp/25 dark:text-badge-webapp-dark dark:border-badge-webapp-dark/20",
  mobileapp:
    "bg-badge-mobileapp/15 text-badge-mobileapp-light border-badge-mobileapp/25 dark:text-badge-mobileapp-dark dark:border-badge-mobileapp-dark/20",
};

const STACK_TYPE_STYLES: Record<ProjectStackType, string> = {
  frontend:
    "bg-badge-frontend/15 text-badge-frontend-light border-badge-frontend/25 dark:text-badge-frontend-dark dark:border-badge-frontend-dark/20",
  fullstack:
    "bg-badge-fullstack/15 text-badge-fullstack-light border-badge-fullstack/25 dark:text-badge-fullstack-dark dark:border-badge-fullstack-dark/20",
  backend:
    "bg-badge-backend/15 text-badge-backend-light border-badge-backend/30 dark:text-badge-backend-dark dark:border-badge-backend-dark/25",
};

export function ProjectBadges({ project, size = "sm" }: ProjectBadgesProps) {
  const { t } = useLocale();

  const sizeClasses =
    size === "sm" ? "h-6 px-2.5 text-[11px]" : "h-7 px-3 text-xs";

  const baseClass = `inline-flex items-center justify-center rounded-md border font-medium uppercase tracking-wider leading-none whitespace-nowrap ${sizeClasses}`;

  return (
    <div className="flex flex-wrap min-[380px]:flex-nowrap items-center gap-1.5 sm:gap-2">
      {/* 1. Архитектура */}
      <span className={`${baseClass} ${STACK_TYPE_STYLES[project.stackType]}`}>
        {t.projects.stackBadges[project.stackType]}
      </span>

      {/* 2. Тип продукта */}
      <span
        className={`${baseClass} ${PROJECT_TYPE_STYLES[project.projectType]}`}
      >
        {t.projects.appTypes[project.projectType]}
      </span>

      {/* 3. Формат работы */}
      <span
        className={`${baseClass} ${COLLABORATION_STYLES[project.collaborationType]}`}
      >
        {t.projects.types[project.collaborationType]}
      </span>
    </div>
  );
}
